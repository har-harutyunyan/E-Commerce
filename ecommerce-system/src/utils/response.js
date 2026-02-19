function success(res, data = null, message = 'Success', status = 200) {
  res.status(status).json({
    success: true,
    message,
    data,
  });
}

function error(res, message = 'Server error', status = 500, details = null) {
  res.status(status).json({
    success: false,
    message,
    ...(details && { details }),
  });
}

module.exports = { success, error };