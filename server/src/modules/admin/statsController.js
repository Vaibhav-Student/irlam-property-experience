const User = require('../users/User');
const Property = require('../properties/Property');
const Viewing = require('../bookings/Viewing');
const Valuation = require('../bookings/Valuation');
const Enquiry = require('../bookings/Enquiry');
const asyncHandler = require('../../utils/asyncHandler');

/**
 * Monthly counts for the last N months, zero-filled.
 * Returns [{ year, month, label, <field>: count }, ...] merged across models.
 */
async function monthlySeries(models, months = 6) {
  const start = new Date();
  start.setUTCDate(1);
  start.setUTCMonth(start.getUTCMonth() - (months - 1));
  start.setUTCHours(0, 0, 0, 0);

  const buckets = new Map();
  for (let i = 0; i < months; i += 1) {
    const d = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + i, 1));
    buckets.set(`${d.getUTCFullYear()}-${d.getUTCMonth()}`, {
      year: d.getUTCFullYear(),
      month: d.getUTCMonth() + 1,
      label: d.toLocaleString('en-GB', { timeZone: 'UTC', month: 'short', year: 'numeric' }),
      properties: 0,
      registrations: 0,
      enquiries: 0, viewings: 0, valuations: 0, sales: 0, rentals: 0,
    });
  }

  for (const [field, Model] of Object.entries(models)) {
    // eslint-disable-next-line no-await-in-loop
    const rows = await Model.aggregate([
      { $match: { createdAt: { $gte: start } } },
      {
        $group: {
          _id: { y: { $year: '$createdAt' }, m: { $month: '$createdAt' } },
          count: { $sum: 1 },
        },
      },
    ]);
    rows.forEach(({ _id, count }) => {
      const bucket = buckets.get(`${_id.y}-${_id.m - 1}`);
      if (bucket) bucket[field] = count;
    });
  }
  const completions = await Property.aggregate([
    { $match: { completedAt: { $gte: start }, status: { $in: ['Sold', 'Rented'] } } },
    { $group: {
      _id: { year: { $year: '$completedAt' }, month: { $month: '$completedAt' }, status: '$status' },
      count: { $sum: 1 },
    } },
  ]);
  for (const { _id, count } of completions) {
    const bucket = buckets.get(_id.year + '-' + (_id.month - 1));
    if (bucket) bucket[_id.status === 'Sold' ? 'sales' : 'rentals'] = count;
  }
  return [...buckets.values()];
}

// @desc    Admin KPI stats + monthly chart aggregations
// @route   GET /api/admin/stats
// @access  Private/Admin
const getStats = asyncHandler(async (req, res) => {
  const [
    totalProperties,
    availableListings,
    soldProperties,
    rentedProperties,
    letsAgreed,
    totalCustomers,
    totalUsers,
    unreadEnquiries,
    pendingViewings,
    newValuations,
    featuredProperties,
    monthly,
  ] = await Promise.all([
    Property.countDocuments(),
    Property.countDocuments({ status: 'Available' }),
    Property.countDocuments({ status: 'Sold' }),
    Property.countDocuments({ status: 'Rented' }),
    Property.countDocuments({ status: 'Let Agreed' }),
    User.countDocuments({ role: 'customer' }),
    User.countDocuments(),
    Enquiry.countDocuments({ status: 'Unread' }),
    Viewing.countDocuments({ status: 'Pending' }),
    Valuation.countDocuments({ status: 'New' }),
    Property.countDocuments({ featured: true }),
    monthlySeries({ properties: Property, registrations: User, enquiries: Enquiry, viewings: Viewing, valuations: Valuation }, [3, 6, 12].includes(Number(req.query.months)) ? Number(req.query.months) : 6),
  ]);

  const byListingType = await Property.aggregate([
    { $group: { _id: '$listingType', count: { $sum: 1 } } },
  ]);
  const listingCounts = {};
  byListingType.forEach(({ _id, count }) => {
    listingCounts[_id] = count;
  });

  return res.status(200).json({
    success: true,
    data: {
      kpis: {
        totalProperties,
        activeListings: availableListings,
        soldProperties,
        rentedProperties,
        letsAgreed,
        totalCustomers,
        totalUsers,
        unreadEnquiries,
        pendingViewings,
        newValuations,
        featuredProperties,
      },
      listingsByType: listingCounts,
      monthly,
    },
  });
});

module.exports = {
  getStats,
};
