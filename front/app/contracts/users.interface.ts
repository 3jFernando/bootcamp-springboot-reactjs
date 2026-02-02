import { IAddress } from "./addresses.interface";

export interface IUser {
    id?: number;
    name: string;
    email: string;
    role?: string;
    avatar?: string;
    status?: string;
    addresses?: IAddress[];
    permissions?: string[];
}

export interface IUserLogin {
    email: string;
    password: string;
}

export interface IUserRegister {
    name: string;
    email: string;
    password: string;
    role: string;
    avatar?: string;
}
