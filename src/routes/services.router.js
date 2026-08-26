import { Router } from "express";
import ServicesController from "../controllers/services.controller.js";

const router = Router();

router.get("/", ServicesController.getAll);
router.get("/:sid", ServicesController.getById);
router.post("/", ServicesController.create);
router.put("/:sid", ServicesController.update);
router.delete("/:sid", ServicesController.delete);

export default router;