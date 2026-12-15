// Shared by the HTML renderer, browser and server. This module must stay free of secrets.
const identity = [
  { name:'name', label:'Full name', auto:'name', max:100 },
  { name:'company', label:'Company name', auto:'organization', max:150 },
  { name:'email', label:'Business email', type:'email', auto:'email', max:254 },
  { name:'phone', label:'Phone number', type:'tel', auto:'tel', max:38, optional:true }
]
const topics = {
  general:'General inquiry', assets:'Asset management', shipping:'Shipping inquiry',
  carrier:'Carrier partnership', partnership:'Business partnership', privacy:'Privacy inquiry'
}
const freightTypes = {
  pallets:'Palletized goods', boxes:'Boxes or cartons', equipment:'Equipment',
  bulk:'Bulk goods', other:'Other freight', unsure:'Help me decide'
}
export const forms = {
  contact: [
    ...identity, {name:'topic',label:'Inquiry type',options:topics,wide:true},
    {name:'message',label:'Message',area:true,wide:true,max:2500,hint:'Describe your question and any important dates.'}
  ],
  quote: [
    ...identity, {name:'origin',label:'Origin',max:180,hint:'City, region and postal code'},
    {name:'destination',label:'Destination',max:180,hint:'City, region and postal code'},
    {name:'freight',label:'Freight type',options:freightTypes,wide:true},
    {name:'details',label:'Shipment details',area:true,wide:true,max:2500,hint:'Include quantity, dimensions, weight with units and preferred dates.'},
    {name:'requirements',label:'Additional requirements',area:true,wide:true,max:1200,optional:true,hint:'Site access, equipment needs or delivery instructions.'}
  ]
}

export function validate(kind, values) {
  const fields = forms[kind]
  const errors = {}, data = {}
  for (const field of fields) {
    const {name, label, optional, max, type, options, area} = field
    const raw = values[name]
    const value = typeof raw === 'string' ? raw.trim() : ''
    data[name] = value
    if (!value) {
      if (!optional) errors[name] = (options ? 'Select ' : 'Enter ') + label.toLowerCase() + '.'
    } else if (options && !Object.hasOwn(options,value)) {
      errors[name] = 'Select one of the available options.'
    } else if (max && value.length > max) {
      errors[name] = 'Use ' + max + ' characters or fewer.'
    } else if (typeof raw !== 'string' || (!area && /[\r\n]/.test(raw)) || /[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(raw)) {
      errors[name] = 'Remove any control characters.'
    } else if (type === 'email' && !/^[^\s@<>(),:;"]+@[^\s@<>(),:;"]+\.[^\s@<>(),:;"]{2,}$/.test(value)) {
      errors[name] = 'Enter a valid email address, such as name@company.com.'
    } else if (type === 'tel' && (!/^\+?[\d.()\s-]+(?:\s*(?:ext\.?|x)\s*\d{1,6})?$/i.test(value) ||
      !/^\d{7,15}$/.test(value.split(/ext|x/i)[0].replace(/\D/g,'')))) {
      errors[name] = 'Use a phone number with 7 to 15 digits, including the country code.'
    }
  }
  return { data, errors }
}
export function formatInquiry(kind, data) {
  const title = kind === 'quote' ? 'Freight quote request' : 'Business inquiry'
  const lines = forms[kind].filter(f=>data[f.name]).map(f=>{
    const val = f.options ? f.options[data[f.name]] : data[f.name]
    return f.label + (f.area ? '\n' : ' — ') + val
  })
  return ['RD International',title,...lines].join('\n\n')
}
