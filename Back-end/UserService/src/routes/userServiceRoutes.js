
import express from "express";

import * as UserController from "../controllers/UserServiceControllers.js";

const router = express.Router();

router.get("/profile", UserController.getProfile);
router.put("/profile", UserController.updateProfile);
router.delete("/profile", UserController.deleteProfile);

export default router;
