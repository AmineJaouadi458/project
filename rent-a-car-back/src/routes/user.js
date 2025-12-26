const { register, login, update, getusers, getuser, updatePassword, logout, refreshToken } = require("../controllers/user");
const asyncHandler = require("../lib/asyncHandler");
const verifytoken = require("../lib/verifyToken");
const registerValidator = require("../middleware/registerValidator");
const userRouter = require("express").Router(); 

userRouter.post("/register", registerValidator(),  asyncHandler(register));
userRouter.post("/login",  asyncHandler(login));
userRouter.get("/logout",  asyncHandler(logout));


userRouter.put("/update/password",verifytoken('admin','user','agent'),  asyncHandler(updatePassword));
userRouter.put("/update/:id",verifytoken('admin','user','agent'),  asyncHandler(update));
userRouter.get("/getallusers",verifytoken('admin'),  asyncHandler(getusers));
userRouter.get('/verify', asyncHandler(refreshToken))
userRouter.get("/:id",verifytoken('admin','user','agent'),  asyncHandler(getuser));



module.exports = userRouter;
