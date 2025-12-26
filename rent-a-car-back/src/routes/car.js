const { getAllCars, getCar, addNewCar, deleteCar, updateCar, updateMaintenance } = require("../controllers/cars");
const asyncHandler = require("../lib/asyncHandler");
const verifytoken = require("../lib/verifyToken");
const carRouter = require("express").Router(); 

carRouter.get("/", asyncHandler(getAllCars))
carRouter.post("/",verifytoken('admin'), asyncHandler(addNewCar))
carRouter.get("/:id", asyncHandler(getCar))
carRouter.delete("/:id",verifytoken('admin'), asyncHandler(deleteCar))
carRouter.put("/:id",verifytoken('admin','agent'), asyncHandler(updateCar))
carRouter.put("/status/:id",verifytoken('admin','agent'), asyncHandler(updateMaintenance))






module.exports=carRouter