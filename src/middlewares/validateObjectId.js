const { Types } = require('mongoose');

const validateObjectId = (paramName) => (req, res, next) => {
  const id = req.params[paramName];

  if (!Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      status: 'error',
      error: `El ID ${id} no tiene un formato valido`
    });
  }

  next();
};

module.exports = validateObjectId;
