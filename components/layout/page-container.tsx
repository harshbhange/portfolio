
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type PageContainerProps = {
    children: ReactNode;
    className?: string;
};

export default function PageContainer({
    children,
    className,
}: PageContainerProps) {
    return (
        <main
            className={cn(
                "mx-auto w-full max-w-5xl px-5 py-24 sm:px-8",
                className
            )}
        >
            {children}
        </main>
    );
}
