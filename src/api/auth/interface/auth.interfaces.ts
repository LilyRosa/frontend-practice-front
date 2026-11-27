export interface LoginInputDto {
  username: string;
  password: string;
}

export interface LoginOutputDto {
  accessToken: string;
}

export interface RegisterInputDto {
  username: string;
  password: string;
}

export interface RegisterOutputDto {
  message: string;
}
