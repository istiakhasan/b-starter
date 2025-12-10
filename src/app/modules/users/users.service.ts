import jwt from "jsonwebtoken";
import { IUser, User } from "./users.model";
import { SortOrder } from "mongoose";
import { paginationHelpers } from "../../../helpers/paginationHelpers";

const createUser = async (data: IUser): Promise<IUser> => {
  return await User.create(data);
};
// const getUsers = async (): Promise<IUser[]> => {
//   return await User.find({})
// };
const getUsers = async (
  filters:any,
  paginationOptions:any 
) => {
  // Extract searchTerm to implement search query
  const { searchTerm, ...filtersData } = filters;
  const { page, limit, skip, sortBy, sortOrder } =
    paginationHelpers.calculatePagination(paginationOptions);

  const andConditions = [];
  // Search needs $or for searching in specified fields
  if (searchTerm) {
    andConditions.push({
      $or: ['name','email'].map(field => ({
        [field]: {
          $regex: searchTerm,
          $options: 'i',
        },
      })),
    });
  }
  // Filters needs $and to fullfill all the conditions
  if (Object.keys(filtersData).length) {
    andConditions.push({
      $and: Object.entries(filtersData).map(([field, value]) => ({
        [field]: value,
      })),
    });
  }

  // Dynamic  Sort needs  field to  do sorting
  const sortConditions: { [key: string]: SortOrder } = {};
  if (sortBy && sortOrder) {
    sortConditions[sortBy] = sortOrder;
  }
  const whereConditions =
    andConditions.length > 0 ? { $and: andConditions } : {};

  const result = await User.find(whereConditions)
    .sort(sortConditions)
    .skip(skip)
    .limit(limit);

  const total = await User.countDocuments(whereConditions);

  return {
    meta: {
      page,
      limit,
      total,
    },
    data: result,
  };
};
const login = async (email: string, password: string) => {
  const user = await User.findOne({ email });

  if (!user) {
    throw new Error("User not found");
  }

  if (user.password !== password) {
    throw new Error("Password is incorrect");
  }

  // JWT Generate
  const accessToken = jwt.sign(
    { email: user.email },
    "access_secret",
    { expiresIn: "1h" }
  );

  const refreshToken = jwt.sign(
    { email: user.email },
    "refresh_secret",
    { expiresIn: "7d" }
  );

  return { user, accessToken, refreshToken };
};

const refreshToken = async (token: string) => {
  try {
    const decoded = jwt.verify(token, "refresh_secret") as { email: string };

    const accessToken = jwt.sign(
      { email: decoded.email },
      "access_secret",
      { expiresIn: "1h" }
    );

    return { accessToken };
  } catch (error) {
    throw new Error("Invalid refresh token");
  }
};

export const UserService = {
  createUser,
  login,
  refreshToken,
  getUsers
};
