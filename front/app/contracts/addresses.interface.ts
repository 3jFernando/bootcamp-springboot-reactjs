import { IUser } from "./users.interface";

export interface IAddress {
    id: number;
    street: string;
    city: string;
    state: string;
    zipCode: string;
    user: IUser;
}