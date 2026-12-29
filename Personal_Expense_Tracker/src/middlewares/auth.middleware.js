//  to varify the toke
const jwt = require("jsonwebtoken");

function authUser(req, res, next) {
  try {
    const { token } = req.cookies;

    // if there is not token
    if (!token) {
      return res.status(401).json({
        message: "Unauthorized:Please log in to continue",
      });
    }

    // verify the token and attach {id} to req.user
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;

    console.log(req.user);
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Unauthorized: Invalid or expired token",
    });
  }
}

module.exports = { authUser };
