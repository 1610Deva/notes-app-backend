const response = (res, statusCode, message, data) => {
  return res.status(statusCode).json({
    code: statusCode,
    status: statusCode < 400 ? 'success' : statusCode < 500 ? 'fail' : 'error',
    message,
    data,
  });
};

export default response;
