const AppFail = require("../lib/AppFail");
const AppSuccess = require("../lib/AppSuccess");
const generatetoken = require("../lib/generateToken");
const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt=require('jsonwebtoken')
const { validationResult } = require("express-validator");


async function register(req, res, next) {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    return res.status(400).json(new AppFail("verify your cridentions"));
  }
  const existUser = await User.findOne({
    $or: [{ email: req.body.email }, { phone: req.body.phone }],
  });
  if (existUser) {
    return res.status(400).json(new AppFail("user already exist!!!"));
  }

  const user = new User(req.body);
  console.log("🚀 ~ register ~ user:", user)
  user.password = bcrypt.hashSync(user.password, 10);
  await user.save();
  user.password = "";
  return res.json(new AppSuccess(user));
}

async  function refreshToken(req,res,next){
  const token = req.cookies.token;
  if (!token) {
    return res.json(new AppFail("no token1"));
  }
  let decode;
  try {
    decode = jwt.verify(token, process.env.JWT);
  } catch (err) {

    res.clearCookie('token' );
    return res.json(new AppFail("no token2"));

  }
  const user = await User.findById(decode.user);
  if (!user) {
    return res.status(400).json(new AppFail("not authorized"));
  }
  const newToken = generatetoken(user._id);
  if (!newToken) {
    return  res.status(400).json(new AppFail("smth went wrong ..."));
  }
  res.cookie("token", newToken, {
    httpOnly: true,
    secure: true, 
    sameSite: 'none',
  });
  user.password = ""; 
  res.status(200).json(new AppSuccess(user));


}
async function login(req, res, next) {
  const existUser = await User.findOne({ email: req.body.email });
  if (!existUser) {
    return res.status(400).json(new AppFail("somthing went wrong!!"));
  }
  const verifypassoword = bcrypt.compareSync(
    req.body.password,
    existUser.password
  );
  if (!verifypassoword) {
    return res.status(400).json(new AppFail("somthing went wrong!!"));
  }
  const token = generatetoken(existUser._id);
  if (!token) {
    return  res.status(400).json(new AppFail("smth went wrong ..."));
  }
  res.cookie("token", token, {
    httpOnly: true,
    secure: true, 
    sameSite: 'none',
  });
  existUser.password = "";
  res.status(200).json(new AppSuccess(existUser));
}


async function update(req, res, next) {
  if (!req.body) {
    return res.status(400).json(new AppFail("failed"));
  }

    req.user.role == "admin"
      ? {
          email: req.body.email,
          name: req.body.name,
          phone: req.body.phone,
          isBanned: req.body.isBanned,
        }
      : { name: req.body.name, phone: req.body.phone };
  if (!(req.user.role == "admin" || req.user._id == req.params.id)) {
    return res.status(400).json(new AppFail("failed"));
  }
  const updateuser = await User.findByIdAndUpdate(req.params.id, user, {
    returnDocument: "after",
  });
  return res.json(new AppSuccess(updateuser));
}
async function updatePassword(req, res, next) {
  if (!req.body) {
    return res.status(400).json(new AppFail("failed"));
  }
  let user = await User.findById(req.user._id);
  if (!bcrypt.compareSync(req.body.oldPassword, user.password)) {
    return res.status(400).json(new AppFail("failed"));
  }
  user.password = bcrypt.hashSync(req.body.newPassword, 10);
  await user.save();
  res.json(new AppSuccess(user));
}
async function getusers(req, res, next) {
  const getallusers = await User.find();
  return res.json(new AppSuccess(getallusers));
}
async function getuser(req, res, next) {
  console.log("first")
  const getallusers = await User.findById(req.params.id);
  return res.json(new AppSuccess(getallusers));
}

async function logout(req, res, next) {
  res.clearCookie('token' );
  // res.clearCookie('token', { domain: 'localhost', path: '/', expires: new Date(0) });
  console.log('cookies deleted');
  res.json(new AppSuccess('success to logout'));
  
}
module.exports = { register, login,logout, getusers, update, getuser, updatePassword ,refreshToken};
