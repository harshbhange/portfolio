"use client"
import { RegisterInput, registerSchema } from "@/lib/validations/auth";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { FieldGroup, FieldLabel, FieldError, Field } from "@/components/ui/field"
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { PasswordInput } from "../ui/input-password";
import GoogleBtn from "./google-btn";

export default function RegisterForm() {
    const [error, setError] = useState<string | null>('')

    const form = useForm<RegisterInput>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            name: "",
            email: "",
            password: "",
            confirmPassword: ""
        }

    })

    const onSubmit = async (data: RegisterInput) => {
        setError("");
        try {
            const { error } = await authClient.signUp.email({
                name: data.name,
                email: data.email,
                password: data.password,
                callbackURL: "/blog",
            });

            if (error) {
                setError(error.message || "Unable to sign in.");
            }
        } catch {
            setError("Something went wrong. Please try again.");
        }
    }

    return (
        <main className="space-y-8">
            <form className="w-full space-y-5" onSubmit={form.handleSubmit(onSubmit)}>
                <FieldGroup className="space-y-2">
                    <Controller name="name" control={form.control} render={({ field, fieldState }) => (
                        <Field>
                            <FieldLabel className="capitalize">
                                {field.name}
                            </FieldLabel>
                            <Input {...field} type="text" placeholder="Name " autoComplete="new-password" />
                            {fieldState.error && (
                                <FieldError errors={[fieldState.error]} />
                            )}

                        </Field>
                    )} />
                    <Controller name="email" control={form.control} render={({ field, fieldState }) => (
                        <Field>
                            <FieldLabel className="capitalize">
                                {field.name}
                            </FieldLabel>
                            <Input {...field} type="email" placeholder="Email" autoComplete="new-password" />
                            {fieldState.error && (
                                <FieldError errors={[fieldState.error]} />
                            )}

                        </Field>
                    )} />
                    <Controller name="password" control={form.control} render={({ field, fieldState }) => (
                        <Field>
                            <FieldLabel className="capitalize">
                                {field.name}
                            </FieldLabel>
                            <PasswordInput {...field} />
                            {fieldState.error && (
                                <FieldError errors={[fieldState.error]} />
                            )}
                        </Field>

                    )} />
                    <Controller name="confirmPassword" control={form.control} render={({ field, fieldState }) => (
                        <Field>
                            <FieldLabel className="capitalize">
                                Confirm Password
                            </FieldLabel>
                            <PasswordInput {...field} />
                            {fieldState.error && (
                                <FieldError errors={[fieldState.error]} />
                            )}
                        </Field>
                    )} />
                </FieldGroup>
                <Button
                    type="submit"
                    className="w-full"
                    disabled={form.formState.isSubmitting}
                >
                    {form.formState.isSubmitting
                        ? "Signing in..."
                        : "Sign in"}
                </Button>
                {error && (
                    <p className="text-sm text-destructive">{error}</p>
                )}
            </form>

            <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-border" />
                <span className="text-muted-foreground text-xs">OR</span>
                <div className="h-px flex-1 bg-border" />
            </div>

            <GoogleBtn setError={setError} />
        </main>
    )

}