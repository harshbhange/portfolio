export default function Footer() {
    return (
        <footer className="border-t px-6 py-8">
            <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
                <p className="text-sm text-muted-foreground">
                    © {new Date().getFullYear()} Harsh.dev. All rights reserved.
                </p>

                <p className="text-sm text-muted-foreground">
                    Built with Next.js, Tailwind CSS & Motion.
                </p>
            </div>
        </footer>
    );
}