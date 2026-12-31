
import * as UserService from "../services/UserService.js";

export const register = async (req, res, next) => {
  try {
    const user = await UserService.register(
      req.body.name,
      req.body.email,
      req.body.password
    );

    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const result = await UserService.login(
      req.body.email,
      req.body.password
    );

    res.json(result);
  } catch (error) {
    next(error);
  }
};

export const getProfile = async (req, res, next) => {
  req.user = {
        id: req.headers['user-id'],
    };
    console.log('User ID:', req.user.id);
  try {
    const user = await UserService.getProfile(req.user.id);
    res.json(user);
  } catch (error) {
    next(error);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const user = await UserService.editProfile(
      req.user.id,
      req.body.name,
      req.body.email
    );

    res.json(user);
  } catch (error) {
    next(error);
  }
};

export const deleteProfile = async (req, res, next) => {
  try {
    const result = await UserService.removeUser(req.user.id);
    res.json(result);
  } catch (error) {
    next(error);
  }
};
