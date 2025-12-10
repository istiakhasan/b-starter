import { Request, Response } from "express";
import { UserService } from "./users.service";
import pick from "../../../helpers/pick";

const createUser = async (req: Request, res: Response) => {
  const result = await UserService.createUser(req.body);

  res.status(200).json({
    success: true,
    message: "User created successfully",
    data: result,
  });
};
const getUsers = async (req: Request, res: Response) => {
  const filters = pick(req.query, ["role","searchTerm"]);
  const paginationOptions = pick(req.query,  ['page', 'limit', 'sortBy', 'sortOrder']);
  const result = await UserService.getUsers(filters, paginationOptions);
  res.status(200).json({
    success: true,
    message: "User created successfully",
    data: result?.data,
    meta: result?.meta,
  });
};

const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const result = await UserService.login(email, password);

  // refresh token cookie তে সেট করবো
  res.cookie("refreshToken", result.refreshToken, {
    httpOnly: true,
    secure: false,
    sameSite: "strict",
  });

  res.status(200).json({
    success: true,
    message: "Login successful",
    accessToken: result.accessToken,
  });
};

const refreshToken = async (req: Request, res: Response) => {
  const token = req.cookies.refreshToken;
  const result = await UserService.refreshToken(token);

  res.status(200).json({
    success: true,
    message: "New access token created",
    accessToken: result.accessToken,
  });
};

const logout = async (req: Request, res: Response) => {
  res.clearCookie("refreshToken");
  res.status(200).json({
    success: true,
    message: "Logout successful",
  });
};

export const UserController = {
  createUser,
  login,
  refreshToken,
  logout,
  getUsers,
};
