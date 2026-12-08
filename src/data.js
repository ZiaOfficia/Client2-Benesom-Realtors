// ✏️ Edit business details here — every section reads from this file.
export const company = {
  name: 'Benesom Realtors',
  legal: 'Benesom Realtors Pvt Ltd',
  phone: '+91 98384 40031',
  phoneRaw: '+919838440031',
  whatsapp: '919838440031',
  address: 'Ganney Ka Purwa, Adil Nagar, Lucknow, Uttar Pradesh',
  mapQuery: 'Ganney Ka Purwa, Adil Nagar, Lucknow',
  hours: 'Mon – Sun · 10:00 AM – 7:00 PM',
}

const u = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80`

export const heroSlides = [
  u('photo-1600596542815-ffad4c1539a9'),
  u('photo-1600585154340-be6161a56a0c'),
  u('photo-1512917774080-9991f1c4c750'),
]

// ⚠️ Placeholder figures — replace with your real numbers before going live.
export const stats = [
  { value: 10, suffix: '+', label: 'Years of local experience' },
  { value: 500, suffix: '+', label: 'Families helped' },
  { value: 100, suffix: '%', label: 'Clear-title focus' },
  { value: 24, suffix: '/7', label: 'Call & WhatsApp support' },
]

export const propertyTypes = [
  { title: 'Residential Plots', tag: 'Build your dream', img: u('photo-1500382017468-9049fed747ef'), desc: 'Well-located plots in and around Adil Nagar with verified papers and clear access roads.' },
  { title: 'Independent Houses', tag: 'Ready to move', img: u('photo-1564013799919-ab600027ffc6'), desc: 'Family homes and villas across Lucknow — new builds and resale, matched to your budget.' },
  { title: 'Apartments & Flats', tag: '1, 2 & 3 BHK', img: u('photo-1545324418-cc1a3fa10c00'), desc: 'Modern flats in gated societies with parking, security and everyday amenities nearby.' },
  { title: 'Commercial Spaces', tag: 'Grow your business', img: u('photo-1497366216548-37526070297c'), desc: 'Shops, offices and showrooms on busy roads with strong footfall and good visibility.' },
  { title: 'Rentals & Leasing', tag: 'Hassle-free', img: u('photo-1560448204-e02f11c3d0e2'), desc: 'Find a tenant or a home to rent, with agreements and police verification handled for you.' },
]
