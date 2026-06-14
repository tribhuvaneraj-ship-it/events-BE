const express = require("express");
const  bookingController = require("../controllers/bookingController");


const router = express.Router();

router.post("/add", bookingController.addBooking);
router.get("/get", bookingController.getAllBookings);
router.put("/update/:id", bookingController.updateBooking);
router.get("/read/:id", bookingController.readBooking);
router.delete("/delete/:id", bookingController.deleteBooking);
router.get("/search/:name", bookingController.searchBooking);








module.exports = router;
