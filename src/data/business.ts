// Single source of truth for shop details, so hours/contact info only
// need to change in one place.
export const BUSINESS = {
  name: 'Balaji Hardware',
  phone: '98001 48407',
  phoneHref: 'tel:+919800148407',
  address: 'M.G Road, Jaigaon, Alipurduar, West Bengal',
  mapsQuery: '26.859088942827714,89.37831767116393',
}

// Saturday isn't explicitly confirmed — assumed to match weekday hours
// since only Sunday was called out as closed. Update here if that's wrong.
export const SCHEDULE = [
  { day: 'Monday', hours: '8:00 AM – 7:00 PM', closed: false },
  { day: 'Tuesday', hours: '8:00 AM – 7:00 PM', closed: false },
  { day: 'Wednesday', hours: '8:00 AM – 7:00 PM', closed: false },
  { day: 'Thursday', hours: '8:00 AM – 7:00 PM', closed: false },
  { day: 'Friday', hours: '8:00 AM – 7:00 PM', closed: false },
  { day: 'Saturday', hours: '8:00 AM – 7:00 PM', closed: false },
  { day: 'Sunday', hours: 'Closed', closed: true },
]

export const HOURS_SUMMARY = 'Mon–Sat, 8:00 AM – 7:00 PM · Closed Sundays'
