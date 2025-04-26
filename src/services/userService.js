import { User } from "../model/index.js";
import bcrypt from "bcryptjs";
export const createUser = async (data) => {
  const user = await User.create(data);
  return user;
};
export const findUser = async (email) => {
  const user = await User.findOne({ where: { email } });
  return user;
};
export const findUserById = async (id) => {
  try {
    if(!id){
        throw new Error('User Id is required')
    }
    const user = await User.findByPk(id);
    if(!user){
        throw new Error(`User ID ${id} not found`)
    }
    return user;
  } catch (err) {
    throw err
  }
};
export const verifyUser = async (email, password) => {
  const user = await User.findOne({ where: { email } });
  if (!user) {
    throw new Error("[Bad Request] User not found");
  }
  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
  if (!isPasswordValid) {
    throw new Error("[Bad Request] Invalid password");
  }
  return user;
};
