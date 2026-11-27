"use client";

import api from "@/src/api/common/base.axios";
import {
  LoginInputDto,
  LoginOutputDto,
  RegisterInputDto,
  RegisterOutputDto,
} from "../interface/auth.interfaces";

export const login = async (
  loginData: LoginInputDto
): Promise<LoginOutputDto> => {
  try {
    const response = await api.post<LoginOutputDto>("auth/login", loginData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const register = async (
  registerData: RegisterInputDto
): Promise<RegisterOutputDto> => {
  try {
    const response = await api.post<RegisterOutputDto>(
      "auth/register",
      registerData
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};
