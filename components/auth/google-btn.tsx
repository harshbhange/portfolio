import { authClient } from "@/lib/auth-client";
import { Button } from "../ui/button"
import { SetStateAction } from "react";
import { FcGoogle } from "react-icons/fc";


type GoogleBtnProps = {
    setError: React.Dispatch<SetStateAction<string | null>>
}

export default function GoogleBtn({ setError }: GoogleBtnProps) {
    const handleGoogleLogin = async () => {
        setError("");
        try {
            await authClient.signIn.social({
                provider: "google",
                callbackURL: "/blog",
            });
        } catch {
            setError("Google sign-in failed. Please try again.");
        }
    };

    return (<Button
        type="button"
        variant="outline"
        className="w-full flex flex-row items-center justify-center gap-2"
        onClick={handleGoogleLogin}
    >
        <span>Continue with</span>
        <FcGoogle className="size-5" />

    </Button>)
}