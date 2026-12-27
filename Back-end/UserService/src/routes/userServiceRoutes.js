
import express from "express";

import * as UserController from "../controllers/UserServiceControllers.js";
import { authenticate } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/register", UserController.register);
router.post("/login", UserController.login);

router.get("/profile", authenticate, UserController.getProfile);
router.put("/profile", authenticate, UserController.updateProfile);
router.delete("/profile", authenticate, UserController.deleteProfile);

export default router;
