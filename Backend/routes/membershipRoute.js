import express from "express";
import { uploadCloud } from "../middleware/cloudinaryUpload.js"
import { createMembership, createOrder, getAllMemberships, getMembershipByReceipt, getMembershipByToken, verifyPayment } from "../controllers/membershipController.js";

const router = express.Router();

router.post("/register", uploadCloud.single("imageFile"), createMembership);
router.get("/", getAllMemberships);          
// router.get("/:id", getSingleMembership);  // Removed: not implemented
router.get("/:id/receipt", getMembershipByReceipt);
router.get("/by-receipt/:receiptNumber", getMembershipByReceipt);
// Secure ID Card by token
router.get("/idcard/:token", getMembershipByToken);

router.post("/create-order", createOrder);
router.post("/verify-payment", verifyPayment);

export default router;