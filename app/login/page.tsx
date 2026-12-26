
import Link from "next/link";
import LoginForm from "@/components/auth/login-form";

export default function LoginPage() {
    return (
        <main className="flex min-h-screen items-center justify-center p-4">
            <div className="w-full max-w-sm space-y-4">
                <div className="space-y-2 text-center">
                    <h1 className="text-3xl font-bold">
                        Welcome Back
                    </h1>

                    <p className="text-muted-foreground">
                        Sign in to read our articles.
                    </p>
                </div>

                <LoginForm />

                <p className="text-muted-foreground text-center text-sm">
                    Don't have an account?{" "}
                    <Link
                        href="/register"
                        className="text-primary underline underline-offset-4"
                    >
                        Create one
                    </Link>
                </p>
            </div>
        </main>
    );
}
