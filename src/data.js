// ✏️ Edit business details here — every section reads from this file.
export const company = {
  name: 'Benesom Realtors',
  legal: 'Benesom Realtors Pvt Ltd',
  phone: '+91 98384 40031',
  phoneRaw: '+919838440031',
  whatsapp: '919838440031',
  email: 'abuzar.ahmad2009@gmail.com',
  address: '2nd Floor, Beam Hospital, NH 230, Pratap Nagar, Lucknow 226022, UP, India',
  mapQuery: 'Beam Hospital, Pratap Nagar, Lucknow 226022',
  site: 'Ganney Ka Purwa, Adil Nagar, Lucknow',
  hours: 'Mon – Sun · 10:00 AM – 7:00 PM',
}

export const img = (name) => `${import.meta.env.BASE_URL}images/${name}`
export const logo = img('logo.png')
export const logoLight = img('logo-light.png')

export const heroSlides = [
  img('plotted-land-wide.jpg'),
  img('built-house-on-site.jpg'),
  img('plot-boundary-palms.jpg'),
]

// ⚠️ Placeholder figures — replace with your real numbers before going live.
export const stats = [
  { value: 10, suffix: '+', label: 'Years of local experience' },
  { value: 500, suffix: '+', label: 'Families helped' },
  { value: 100, suffix: '%', label: 'Clear-title focus' },
  { value: 24, suffix: '/7', label: 'Call & WhatsApp support' },
]

export const propertyTypes = [
  { title: 'Residential Plots', tag: 'Build your dream', img: img('plotted-land-wide.jpg'), desc: 'Demarcated plots on open, level land with internal roads already laid out.' },
  { title: 'Gated Plots', tag: 'Boundary & greenery', img: img('plot-boundary-palms.jpg'), desc: 'Plots with brick boundary, fencing and palm-lined edges for a secure, green setting.' },
  { title: 'Independent Houses', tag: 'Ready to move', img: img('built-house-on-site.jpg'), pos: 'object-[85%_center]', desc: 'Families are already living on site — see finished homes before you decide.' },
  { title: 'Construction Support', tag: 'Plot + house', img: img('house-under-construction.jpg'), desc: 'Buy a plot and build with us — homes are going up right now on the project.' },
  { title: 'Internal Roads', tag: 'Well connected', img: img('plots-internal-road.jpg'), desc: 'Every plot opens onto an internal road with electricity poles already in place.' },
]

// Gallery — `render: true` labels 3D visuals so buyers know they are illustrations.
export const gallery = [
  { src: img('plotted-land-wide.jpg'), title: 'Plotted land with laid-out roads', span: 'md:col-span-2 md:row-span-2' },
  { src: img('built-house-on-site.jpg'), title: 'Finished home on site', pos: 'object-[85%_center]' },
  { src: img('house-under-construction.jpg'), title: 'Houses under construction' },
  { src: img('kids-play-area-render.jpg'), title: "Kids' play area", render: true, span: 'md:col-span-2' },
  { src: img('plot-boundary-palms.jpg'), title: 'Boundary wall & palm trees', span: 'md:row-span-2' },
  { src: img('floor-plan-render.jpg'), title: 'Sample 2 BHK floor plan', render: true, span: 'md:col-span-2' },
  { src: img('temple-nearby.jpg'), title: 'Temple close by', span: 'md:row-span-2' },
  { src: img('plots-internal-road.jpg'), title: 'Internal road & electricity poles' },
  { src: img('green-surroundings-peacock.jpg'), title: 'Peacocks in the green surroundings' },
]
