import { UUID } from "crypto";

export type TProductTenant = {
    id?: bigint;
    name: string;
    productId: UUID;
    status: string;
}