export const call = { title: 'Call (205) 662-8798', href: 'tel:+12056628798' };
export const quote = { title: 'Get a Quote', href: '/rates' };

export const pages = {
  retreats: { title: 'Retreats & Camps', href: '/retreats', photo: 'cabin-walk' },
  dayEvents: { title: 'Day Events', href: '/day-events', photo: 'cabin-porch-gathering' },
  fieldTrips: { title: 'School Field Trips', href: '/field-trips', photo: 'field-trip-tower-stairs' },
  lodging: { title: 'Lodging & Meeting Spaces', href: '/lodging', photo: 'bunk-room', menuDescription: 'Cabins, guest rooms and gathering spaces.' },
  activities: { title: 'Activities', href: '/activities', photo: 'canoes-green', menuDescription: 'Ropes course, lake and group games.' },
  meals: { title: 'Meals', href: '/meals', photo: 'dining-hall', menuDescription: '8 am, noon and 6 pm.' },
  rates: { title: 'Rates', href: quote.href },
  guide: { title: 'Group Leader Guide', href: '/group-leaders' },
  forms: { title: 'Forms', href: '/forms' },
  faq: { title: 'FAQ', href: '/faq' },
  story: { title: 'Our Story', href: '/about' },
  contact: { title: 'Contact & Tours', href: '/contact' },
  work: { title: 'Work With Us', href: '/work-with-us' },
  give: { title: 'Give', href: '/give' },
};

const bringYourGroup = { photoMenu: true, title: 'Bring Your Group', links: [pages.retreats, pages.dayEvents, pages.fieldTrips] };
const campus = { photoMenu: true, title: 'The Campus', links: [pages.lodging, pages.activities, pages.meals] };
const booked = { title: 'Booked Groups', links: [pages.guide, pages.forms, pages.faq] };
const about = { title: 'About', links: [pages.story, pages.contact] };

export const menu = [bringYourGroup, campus, pages.rates, booked, about];
export const footer = [
  { title: bringYourGroup.title, links: [...bringYourGroup.links, pages.rates] },
  booked,
  { title: 'Timberlake', links: [pages.story, ...campus.links, pages.contact, pages.work, pages.give] },
];
