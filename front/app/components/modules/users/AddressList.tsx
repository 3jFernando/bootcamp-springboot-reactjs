
import { IUser } from "@/contracts/users.interface";
import { IAddress } from "@/contracts/addresses.interface";
import { BtnBasic } from "@/components/shared/BtnBasic";

export function AddressList({ user, isLoading }: { user: IUser, isLoading: boolean }) {
    return (
        <div className="w-full flex flex-col gap-2">
            <h2>Address List</h2>
            {
                user && user.addresses && user.addresses.length > 0 && user.addresses.map((address: IAddress) => (
                    <div key={address.id} className="hover:opacity-80 hover:bg-gray-100 transition-all py-4 px-2 mb-1 rounded shadow-md">
                        <div className="flex items-center justify-between gap-4">
                            <div>
                                <p>{address.street}</p>
                                <p>{address.city}</p>
                                <p>{address.state}</p>
                                <p>{address.zipCode}</p>
                            </div>
                            {/*              <BtnBasic title="Delete" /> */}
                        </div>
                    </div>))}
            {
                !(user && user.addresses && user.addresses.length > 0) && !isLoading && <p>User don&apos;t have addresses</p>
            }
            {
                isLoading && <p>Loading...</p>
            }
        </div>
    )
}