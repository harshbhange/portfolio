import RegisterForm from '@/components/auth/register-form'
import Link from 'next/link'

export default function RegisterPage() {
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

                <RegisterForm />

                <p className="text-muted-foreground text-center text-sm">
                    have an account{" "}
                    <Link
                        href="/login"
                        className="text-primary underline underline-offset-4"
                    >
                        Login to
                    </Link>
                </p>
            </div>
        </main>
    )
}
