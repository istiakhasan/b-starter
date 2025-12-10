/* eslint-disable @typescript-eslint/no-this-alias */
import { Schema, model } from 'mongoose';

 export type IUser = {
  name:string;
  role:string
  email:string
  password:string
};
const UserSchema = new Schema<IUser>(
  {
    role: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
    },
    password: {
      type: String,
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
    },
  }
);


export const User = model<IUser>('User', UserSchema);

