
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { MdLogout } from "react-icons/md";


export default function LogOut() {
    const router = useRouter()
    const logOut = async () => {

        await authClient.signOut({
            fetchOptions: {
                onSuccess: () => {
                    router.push("/login"); // redirect to login page
                },
            },
        });
    }
    return (
        <button
            className={"w-full justify-between flex items-center bg-transparent hover:bg-transparent hover:text-red-600 text-red-500"}
            onClick={logOut}>
            <MdLogout size={15} />
            Log Out</button>
    )
}