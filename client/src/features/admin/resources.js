export const roles = ['customer', 'landlord', 'tenant', 'admin'];
const users = {
  api: 'users', fields: { name: 'required', email: 'email', phone: 'tel', role: roles, isActive: 'checkbox', isVerified: 'checkbox',
    'address.street': 'text', 'address.area': 'text', 'address.city': 'text', 'address.postcode': 'text' },
};
function accounts(role, title) {
  return { ...users, title, role, list: '/' + role + '-management', detail: '/admin-' + role + '-profile' };
}
function content(type, title, list, fields = {}) {
  return { api: 'content', type, title, list: '/' + list, fields: {
    title: 'required', category: 'text', ...fields, body: 'textarea', order: 'number', isPublished: 'checkbox',
  }};
}
export const resources = {
  customer: accounts('customer', 'Customers'),
  tenant: accounts('tenant', 'Tenants'),
  landlord: accounts('landlord', 'Landlords'),
  admins: { ...users, role: 'admin', title: 'Administrators', list: '/admin-accounts' },
  enquiries: { createFields: {
    name: 'required', email: 'email', phone: 'tel', enquiryType: ['General','Property','Mortgage','Sell','Let','Landlord', 'Tenant', 'Buyer'],
    property: 'listing', subject: 'text', message: 'textarea',
  }, title: 'Enquiries', api: 'enquiries', list: '/all-enquiries', detail: '/admin-enquiry-details',
    fields: { status: ['Unread', 'In Progress', 'Replied', 'Closed'], adminReply: 'textarea' } },
  viewings: { createFields: {
    name: 'required', email: 'email', phone: 'tel', property: 'listing', preferredDate: 'date',
    preferredTimeSlot: 'required', viewingType: ['In-Person','Video Call'], notes: 'textarea',
  }, title: 'Viewing requests', api: 'viewings', list: '/admin-viewing-requests', detail: '/admin-viewing-details',
    fields: { status: ['Pending', 'Confirmed', 'Rescheduled', 'Completed', 'Cancelled'], preferredDate: 'date',
      preferredTimeSlot: 'required', viewingType: ['In-Person', 'Video Call'], adminNotes: 'textarea' } },
  valuations: { createFields: {
    ownerName: 'required', email: 'email', phone: 'required', address: 'required', postcode: 'required',
    valuationType: ['Sale','Letting','Both'], preferredDate: 'date', propertyType: 'text', bedrooms: 'number', notes: 'textarea',
  }, title: 'Valuation requests', api: 'valuations', list: '/valuation-requests-list', detail: '/valuation-request-details',
    fields: { status: ['New', 'Scheduled', 'Completed', 'Archived'], preferredDate: 'date',
      assignedAgent: 'text', estimatedMonthlyRent: 'number', propertyType: 'text', bedrooms: 'number', estimatedValueMin: 'number', estimatedValueMax: 'number', notes: 'textarea' } },
  blog: { ...content('blog', 'Blog articles', 'blog-management', { summary: 'textarea', authorOrRole: 'text', coverImage: 'file' }),
    detail: '/edit-blog-article', add: '/add-blog-article' },
  faq: content('faq', 'Frequently asked questions', 'faqs-management'),
  testimonial: content('testimonial', 'Testimonials', 'testimonials-management', { rating: 'rating', authorOrRole: 'text', coverImage: 'file' }),
  guide: content('area-guide', 'Area guides', 'area-guides-management', { summary: 'textarea', coverImage: 'file', highlights: 'text' }),
  team: content('team', 'Our team', 'team-management', { authorOrRole: 'text', coverImage: 'file' }),
};

export function nameOf(row) {
  return row.title || row.ownerName || row.name || row.customer?.name || row.guestDetails?.name || row.property?.title || row._id;
}

export function stateOf(row) {
  if (row.role) return row.isActive ? 'Active' : 'Inactive';
  return row.status || (row.isPublished ? 'Published' : 'Draft');
}

export function label(key) {
  const text = key.split('.').pop().replace(/([A-Z])/g, ' $1').toLowerCase();
  return text[0].toUpperCase() + text.slice(1);
}
