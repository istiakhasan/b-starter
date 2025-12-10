import express from "express";
import { UserController } from "./users.controller";

import {
  createUserValidation,
  loginValidation,
  refreshTokenValidation,
} from "./user.validation";
import validateRequest from "../../middlewares/validateRequest";


const router = express.Router();

router.post(
  "/",
  validateRequest(createUserValidation),
  UserController.createUser
);
router.get(
  "/",
  UserController.getUsers
);

router.post(
  "/login",
  validateRequest(loginValidation),
  UserController.login
);

router.post(
  "/refresh-token",
  validateRequest(refreshTokenValidation),
  UserController.refreshToken
);

router.post("/logout", UserController.logout);

export const UserRouter = router;
