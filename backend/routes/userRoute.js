import express from "express";

import { verifyToken } from "../utils/verifyUser.js";

import {
  updateUser,
  deleteUser,
  signOut,
} from "../controllers/userControllers/userController.js";

import {
  checkAvailability,
  listAllVehicles,
  searchCar,
  showVehicleDetails,
} from "../controllers/userControllers/userAllVehiclesController.js";

import { editUserProfile } from "../controllers/userControllers/userProfileController.js";

import {
  BookCar,
  razorpayOrder,
  getVehiclesWithoutBooking,
  filterVehicles,
  showOneofkind,
  showAllVariants,
  findBookingsOfUser,
  sendBookingDetailsEamil,
  latestbookings,
} from "../controllers/userControllers/userBookingController.js";

const router = express.Router();

// ========================
// User account routes
// ========================

// Note: verifyToken removed on some routes due to CORS issue on free domain
router.post("/update/:id", updateUser);
router.delete("/delete/:id", deleteUser);
router.get("/signout", signOut);

// ========================
// Vehicle listing routes
// ========================
router.get("/listAllVehicles", listAllVehicles);
router.post("/showVehicleDetails", showVehicleDetails);
router.post("/editUserProfile/:id", editUserProfile);

// router.post("/searchCar", searchCar);          // Uncomment if needed
// router.post("/checkAvailability", checkAvailability);  // Uncomment if needed

// ========================
// Booking & payment routes
// ========================
router.post("/razorpay", verifyToken, razorpayOrder); // Payment
router.post("/bookCar", BookCar);
router.post("/filterVehicles", filterVehicles);
router.post(
  "/getVehiclesWithoutBooking",
  getVehiclesWithoutBooking,
  showAllVariants
);
router.post(
  "/showSingleofSameModel",
  getVehiclesWithoutBooking,
  showOneofkind
);

router.post("/findBookingsOfUser", findBookingsOfUser);
router.post("/latestbookings", latestbookings);
router.post("/sendBookingDetailsEamil", sendBookingDetailsEamil);

export default router;

