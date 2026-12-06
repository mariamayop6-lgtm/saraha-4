
import { user } from "./user.repository.js";

export async function findUserByEmail(email) {
  if (!email) {
    throw new Error("Email is required");
  }
  return await user.findOne({ email });
}

export async function findUserById(userId) {
  return User.findOne({id:userId});
  
}

export async function createUser(date) {

  const user = date;
  
return await user.save();


  const createdUser = await newUser.save();
  return createdUser;
}