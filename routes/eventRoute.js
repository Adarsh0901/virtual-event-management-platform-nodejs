import express from "express";
import AuthMiddleware from "../middlewares/authMiddleware.js";
import { listEvent, createEvent, updateEvent, registerEvent, deregisterEvent } from '../controllers/eventController.js';
const router = express.Router();

router.get("/", AuthMiddleware, listEvent);
router.post("/", AuthMiddleware, createEvent);
router.put("/:id", AuthMiddleware, updateEvent);
router.post("/register/:id/", AuthMiddleware, registerEvent);
router.post("/deregister/:id/", AuthMiddleware, deregisterEvent);

export default router;