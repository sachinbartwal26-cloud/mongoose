const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  const bearerHeader = req.headers["authorization"];  //Bearer ka literal meaning  --->>   jo token carry kare wahi access le sakta hai

  if (!bearerHeader) {
    return res.status(401).json({
      message: "Token missing"
    });
  }

  const token = bearerHeader.split(" ")[1];   //["Bearer", "eyJhbGc..."]index 1 per token hai

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {  // here err, decoded are predefined variable of jwt, first one is for error and second one is for decoded token // you can be change both variable name
    if (err) {
      return res.status(401).json({
        message: "Invalid token"
      });
    }

    req.user = decoded;     //token → verify → decoded → req.user
    next();
  });
};

module.exports = verifyToken;
