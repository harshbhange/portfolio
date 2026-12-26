
"use client";

import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "../ui/dropdown-menu";

import { Button } from "../ui/button";
import { Avatar } from "../ui/avatar";
import UserAvatar from "./user-avatar";

import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { FaUser } from "react-icons/fa";
import { LogIn, UserPlus, LogOut } from "lucide-react";

import { motion } from "motion/react";

export default function UserBtn() {
    const router = useRouter();
    const { isPending, data: session } = authClient.useSession();

    const isLoggedIn = !!session?.user;

    const handleLogout = async () => {
        await authClient.signOut({
            fetchOptions: {
                onSuccess: () => {
                    router.push("/login");
                    router.refresh();
                },
            },
        });
    };

    const buttonVariants = {
        initial: {
            opacity: 0,
            y: -5,
            scale: 0.95,
        },
        animate: {
            opacity: 1,
            y: 0,
            scale: 1,
        },
    };

    if (isPending) {
        return (
            <motion.div
                variants={buttonVariants}
                initial="initial"
                animate="animate"
                transition={{ duration: 0.2 }}
            >
                <Avatar className="flex items-center justify-center">
                    <AiOutlineLoading3Quarters className="size-4 animate-spin" />
                </Avatar>
            </motion.div>
        );
    }

    return (
        <motion.div
            variants={buttonVariants}
            initial="initial"
            animate="animate"
            transition={{
                duration: 0.3,
                ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
            className="flex items-center"
        >
            <DropdownMenu>
                <DropdownMenuTrigger
                    render={
                        <Button
                            variant="outline"
                            size="icon"
                            className="rounded-full"
                            aria-label="Open account menu"
                        >
                            {isLoggedIn ? (
                                <UserAvatar user={session.user} />
                            ) : (
                                <FaUser size={16} />
                            )}
                        </Button>
                    }
                />

                <DropdownMenuContent
                    align="end"
                    sideOffset={10}
                    className="w-64"
                >
                    {isLoggedIn ? (
                        <>
                            <DropdownMenuGroup>
                                <DropdownMenuLabel className="font-normal">
                                    <div className="flex items-center gap-3">
                                        <UserAvatar user={session.user} />

                                        <div className="flex min-w-0 flex-col gap-1">
                                            <p className="truncate text-sm font-medium">
                                                {session.user.name}
                                            </p>

                                            <p className="truncate text-xs text-muted-foreground">
                                                {session.user.email}
                                            </p>
                                        </div>
                                    </div>
                                </DropdownMenuLabel>
                            </DropdownMenuGroup>

                            <DropdownMenuSeparator />

                            <DropdownMenuGroup>
                                <DropdownMenuItem
                                    onClick={() => router.push("/blog")}
                                >
                                    My Blog
                                </DropdownMenuItem>
                            </DropdownMenuGroup>

                            <DropdownMenuSeparator />

                            <DropdownMenuGroup>
                                <DropdownMenuItem
                                    onClick={handleLogout}
                                    className="text-destructive focus:text-destructive"
                                >
                                    <LogOut size={16} />
                                    Log out
                                </DropdownMenuItem>
                            </DropdownMenuGroup>
                        </>
                    ) : (
                        <>
                            <DropdownMenuGroup>
                                <DropdownMenuLabel>
                                    Welcome
                                </DropdownMenuLabel>
                            </DropdownMenuGroup>

                            <DropdownMenuSeparator />

                            <DropdownMenuGroup>
                                <DropdownMenuItem
                                    onClick={() => router.push("/login")}
                                >
                                    <LogIn size={16} />
                                    Log in
                                </DropdownMenuItem>

                                <DropdownMenuItem
                                    onClick={() => router.push("/register")}
                                >
                                    <UserPlus size={16} />
                                    Register
                                </DropdownMenuItem>
                            </DropdownMenuGroup>
                        </>
                    )}
                </DropdownMenuContent>
            </DropdownMenu>
        </motion.div>
    );
}
