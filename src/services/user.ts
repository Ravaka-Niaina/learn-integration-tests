import {
  insertUser,
  findUserByEmail,
} from '../repositories/user';

// Function to create a new user
export async function createUser(name: string, email: string) {
  const result = await insertUser(name, email);

  return {
    id: result.lastID,
    name,
    email,
  };
}

// Function to get a user by email
export async function getUserByEmail(email: string) {
  return findUserByEmail(email);
}