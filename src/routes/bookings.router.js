import { Router } from "express";
import BookingsController from "../controllers/bookings.controller.js";

const router = Router();

router.get("/:bid", BookingsController.getById);
router.post("/", BookingsController.create);
router.post("/:bid/services/:sid", BookingsController.addService);

export default router;