const { verify } = require("jsonwebtoken");
const asyncHandler = require("../lib/asyncHandler");

const {
  getReservation,
  getSinglerReservation,
  addReservation,
  deleteReservation,
  updateReservation,
  statusStarted,
  statuscanceled,
  statuscompleted,
  getCarReservedDays,
} = require("../controllers/reservation");
const verifytoken = require("../lib/verifyToken");

const ReseravationRouter = require("express").Router();

ReseravationRouter.get("/", verifytoken('admin','agent','user'),  asyncHandler(getReservation));
ReseravationRouter.get("/reservedDates/:carId", verifytoken('admin','agent','user'),  asyncHandler(getCarReservedDays));
ReseravationRouter.get("/:id",verifytoken('admin','agent','user'),  asyncHandler(getSinglerReservation));
 
ReseravationRouter.post("/",verifytoken('admin','agent','user'),  asyncHandler(addReservation));
ReseravationRouter.delete("/:id",verifytoken('admin'),  asyncHandler(deleteReservation));
ReseravationRouter.put("/:id",verifytoken('admin','agent'),  asyncHandler(updateReservation));

ReseravationRouter.put("/started/:id",verifytoken('admin','agent'),  asyncHandler(statusStarted));
ReseravationRouter.put("/cancled/:id",verifytoken('admin','agent'),  asyncHandler( statuscanceled));
ReseravationRouter.put("/completed/:id",verifytoken('admin','agent'),  asyncHandler(statuscompleted));

module.exports = ReseravationRouter;
