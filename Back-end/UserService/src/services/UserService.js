
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import {
  createUser,
  findUserByEmail,
  findUserById,
  updateUser,
  deleteUser
} from "../models/UserServiceModel.js";

export const register = async (name, email, password) => {
  if (!name || !email || !password || password.length < 8) {
    throw new Error("Dados inválidos. A palavra-passe deve ter pelo menos 8 caracteres.");
  }

  const existingUser = await findUserByEmail(email);

  if (existingUser) {
    throw new Error("Este email já está registado.");
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const id = await createUser(name,
    email,
    hashedPassword,
    "user");

  return { id, name, email };
};

export const login = async (email, password) => {
  const user = await findUserByEmail(email);

  if (!user) {
    throw new Error("Credenciais inválidas.");
  }

  const validPassword = await bcrypt.compare(
    password,
    user.password
  );

  if (!validPassword) {
    throw new Error("Credenciais inválidas.");
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
  );

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email
    }
  };
};

export const getProfile = async (id) => {
  const user = await findUserById(id);

  if (!user) {
    throw new Error("Utilizador não encontrado.");
  }

  return user;
};

export const editProfile = async (id, name, email) => {
  if (!name || !email) {
    throw new Error("Nome e email são obrigatórios.");
  }

  return updateUser(id, name, email);
};

export const removeUser = async (id) => {
  const user = await findUserById(id);

  if (!user) {
    throw new Error("Utilizador não encontrado.");
  }

  await deleteUser(id);

  return { message: "Utilizador eliminado com sucesso." };
};
