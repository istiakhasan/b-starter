import { z } from "zod";

export const createUserValidation = z.object({
  body: z.object({
    name: z.string("Name is required").nonempty("Name is required"),
    email: z.string("Email is required"),
    password: z.string("Password is required"),
  }),
});

export const loginValidation = z.object({
  email: z.string().nonempty("Email is required").email("Email must be valid"),
  password: z.string().nonempty("Password is required"),
});

export const refreshTokenValidation = z.object({
  refreshToken: z.string().nonempty("Refresh token is required"),
});
