const User = require("../models/User");
const AppFail = require("./AppFail");
const jwt = require("jsonwebtoken");

function verifytoken(...role) {
  return async (req, res, next) => {
    const token = req.cookies.token;
    console.log(token)
    if (!token) {
      return res.status(400).json(new AppFail("not authorized token"));
    }
    let decode;
    try {
      decode = jwt.verify(token, process.env.JWT);
    } catch (err) {
      return res.status(400).json(new AppFail("not authorized"));
    }
    const user = await User.findById(decode.user);
    if (!user) {
      return res.status(400).json(new AppFail("not authorized"));
    }
    if (!role.includes(user.role)) {
      return res.status(400).json(new AppFail("not authorized"));
    }
    delete user.password;
    req.user = user;
    next();
  };
}
module.exports = verifytoken;
