import test from 'node:test'
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import inquiry from '../api/inquiry.js'
import { validate, formatInquiry } from '../src/fields.js'

const details = {name:'Alex Doe', company:'Example Co', email:'alex@example.com',phone:'+1 202 555 0177'}
const samples = {
  contact: {...details,topic:'carrier',message:'Available on Tuesday.'},
  quote: {...details,origin:'City A',destination:'City B',freight:'pallets',details:'Five cartons on one pallet.'}
}
function run(body, override={}) {
  return new Promise((resolve,reject)=>{
    const req = { method:'POST', headers:{'content-type':'application/json',host:'example.com',origin:'https://example.com'}, body,...override }
    const res = {setHeader(){},writeHead(code){this.code=code},end(raw){resolve([this.code,JSON.parse(raw)])}}
    inquiry(req,res).catch(reject)
  })
}
const payload = kind => ({kind,id:randomUUID(),data:samples[kind]})

test('shared validation checks required fields, email, telephone, choices and length',()=>{
  for (const [kind,data] of Object.entries(samples)) {
    assert.deepEqual(validate(kind,data).errors,{})
    assert.deepEqual(validate(kind,{...data,phone:''}).errors,{})
    const invalid=validate(kind,{...data,name:' ',company:'x'.repeat(151),email:'bad',phone:'12'}).errors
    assert.deepEqual(Object.keys(invalid).sort(),['company','email','name','phone'])
    assert.match(formatInquiry(kind,data),/Alex Doe/)
  }
  assert.ok(validate('contact',{...samples.contact,topic:'__proto__'}).errors.topic)
  assert.ok(validate('quote',{...samples.quote,freight:'bad'}).errors.freight)
  assert.ok(validate('contact',{...samples.contact,email:'test@example.org\nBcc: test@example.com'}).errors.email)
})
test('reject invalid methods, content types, cross-origin requests and malformed payloads',async()=>{
  assert.equal((await run({}, {method:'GET'}))[0],405)
  assert.equal((await run({}, {headers:{}}))[0],415)
  assert.equal((await run({}, {headers:{'content-type':'application/json',origin:'https://elsewhere.example',host:'example.com'}}))[0],403)
  assert.equal((await run({}, {headers:{'content-type':'application/json','content-length':'100000'}}))[0],413)
  assert.equal((await run('invalid'))[0],400)
  assert.equal((await run({...payload('contact'),website:'x'}))[0],400)
  assert.equal((await run({...payload('quote'),data:{}}))[0],422)
})
test('draft mode never sends. Email mode requires explicit receipt from the provider',async t=>{
  const mock = t.mock.method(globalThis,'fetch',async()=>Response.json({id:'accepted'}))
  for(const key of ['INQUIRY_FROM','INQUIRY_TO','RESEND_API_KEY']) delete process.env[key]
  assert.equal((await run(payload('quote')))[0],503)
  assert.equal(mock.mock.callCount(),0)
  Object.assign(process.env,{INQUIRY_FROM:'sender@example.com',INQUIRY_TO:'destination@example.com',RESEND_API_KEY:'test-only'})
  for(const kind of ['contact','quote']) {
    const request=payload(kind)
    assert.deepEqual(await run(request),[202,{accepted:true}])
    const options = mock.mock.calls.at(-1).arguments[1]
    assert.ok(options.headers['Idempotency-Key'].endsWith(request.id))
    assert.equal(JSON.parse(options.body).reply_to,details.email)
  }
  mock.mock.mockImplementation(async()=>Response.json({},{status:401}))
  assert.deepEqual(await run(payload('contact')),[502,{accepted:false}])
  mock.mock.mockImplementation(async()=>Response.json({}))
  assert.equal((await run(payload('quote')))[0],502)
  mock.mock.mockImplementation(async()=>{throw Error('timeout')})
  assert.equal((await run(payload('quote')))[0],502)
  await run(payload('quote'))
  assert.equal((await run(payload('quote')))[0],429)
})
