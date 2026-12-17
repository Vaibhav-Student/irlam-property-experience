function paginate(req) {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20));
  return { page, limit, skip: (page - 1) * limit };
}

function listResponse(res, data, total, { page, limit }) {
  return res.status(200).json({
    success: true,
    count: data.length,
    pagination: { page, limit, total, pages: Math.max(1, Math.ceil(total / limit)) },
    data,
  });
}

module.exports = { paginate, listResponse };
