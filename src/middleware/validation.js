export const validation = (userValidation) => {
  return (req, res, next) => {
  let data = userValidation.validate(req.body);
  let error = data.error;
  if (error) {
    res.json({
      success: "false",
      message: error.message,
    });
  } else {
    next();
  }
}
}

export default validation