export default interface IUser {
  name: string;
  email: string;
  password: string;
  role: "admin" | "user";
}

export interface IUserLogin {
  email: string;
  password: string;
}

export interface IUserRegister extends IUser {}
