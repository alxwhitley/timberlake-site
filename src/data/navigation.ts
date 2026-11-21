// Keep existing ministry destinations available until the replacement pages ship.
const ministry = 'https://www.timberlakeministries.org';
export const call = { title: 'Call (205) 662-8798', href: 'tel:+12056628798' };
export const quote = { title: 'Get a Quote', href: '/rates' };

export const pages = {
  retreats: { title: 'Retreats & Camps', href: ministry + '/dates-and-rates' },
  dayEvents: { title: 'Day Events', href: ministry + '/day-use-rental' },
  fieldTrips: { title: 'School Field Trips', href: ministry + '/field-trips' },
  lodging: { title: 'Lodging & Meeting Spaces', href: ministry + '/facilities' },
  activities: { title: 'Activities', href: ministry + '/activities' },
  meals: { title: 'Meals', href: '/#meals' },
  rates: { title: 'Rates', href: quote.href },
  guide: { title: 'Group Leader Guide', href: ministry + '/rental-agreement' },
  forms: { title: 'Forms', href: ministry + '/forms' },
  faq: { title: 'FAQ', href: ministry + '/learn/faqs-' },
  story: { title: 'Our Story', href: ministry + '/learn/history' },
  contact: { title: 'Contact & Tours', href: ministry + '/contact' },
  work: { title: 'Work With Us', href: ministry + '/learn/work-with-us' },
  give: { title: 'Give', href: 'https://www.cognitoforms.com/Timberlake1/OnlineDonations' },
};

const bringYourGroup = { title: 'Bring Your Group', links: [pages.retreats, pages.dayEvents, pages.fieldTrips] };
const campus = { title: 'The Campus', links: [pages.lodging, pages.activities, pages.meals] };
const booked = { title: 'Booked Groups', links: [pages.guide, pages.forms, pages.faq] };
const about = { title: 'About', links: [pages.story, pages.contact] };

export const menu = [bringYourGroup, campus, pages.rates, booked, about];
export const footer = [
  { title: bringYourGroup.title, links: [...bringYourGroup.links, pages.rates] },
  booked,
  { title: 'Timberlake', links: [pages.story, ...campus.links, pages.contact, pages.work, pages.give] },
];
