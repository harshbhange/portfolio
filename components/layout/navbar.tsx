import { checkAdmin } from "@/app/blog/actions";
import NavbarClient from "./navbar-client";

export default async function Navbar() {
    const isAdmin = await checkAdmin();
    return <NavbarClient isAdmin={isAdmin} />;
}