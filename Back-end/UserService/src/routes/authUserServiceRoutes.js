import express from "express";

import * as UserController from "../controllers/UserServiceControllers.js";

const router = express.Router();

router.post("/register", UserController.register);
router.post("/login", UserController.login);

export default router;