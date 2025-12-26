const { creatCoupon, getCoupon, updateCoupon, deleteCoupon } = require("../controllers/coupon");
const verifytoken=require('../lib/verifyToken')
const couponRouter = require("express").Router();
const asyncHandler = require("../lib/asyncHandler");


couponRouter.post('/',verifytoken('admin'), asyncHandler(creatCoupon))
couponRouter.get('/',verifytoken('admin'), asyncHandler(getCoupon))
couponRouter.put('/:id',verifytoken('admin'), asyncHandler(updateCoupon))
couponRouter.delete('/:id',verifytoken('admin'), asyncHandler(deleteCoupon))

module.exports=couponRouter