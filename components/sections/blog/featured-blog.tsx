
"use client";

import Link from "next/link";
import { ArrowUpRight, Clock3 } from "lucide-react";
import { motion } from "motion/react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

type FeaturedBlogCardProps = {
    title: string;
    description: string;
    category: string;
    date: string;
    readTime: string;
    slug: string;
};

const itemAnimation = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
};

export default function FeaturedBlogCard({
    title,
    description,
    category,
    date,
    readTime,
    slug,
}: FeaturedBlogCardProps) {


    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            variants={itemAnimation}
            transition={{ duration: 0.6 }}
        >
            <Card className="group rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg">
                <CardHeader className="p-8 sm:p-12">
                    <div className="mb-5 flex items-center gap-3">
                        <Badge>{category}</Badge>

                        <span className="text-sm text-muted-foreground">
                            {date}
                        </span>
                    </div>

                    <CardTitle className="max-w-2xl text-3xl font-bold tracking-tight transition-colors group-hover:text-primary sm:text-4xl">
                        {title}
                    </CardTitle>

                    <CardDescription className="mt-3 max-w-2xl text-base leading-relaxed">
                        {description}
                    </CardDescription>
                </CardHeader>

                <CardContent className="flex items-center justify-between px-8 pb-8 sm:px-12 sm:pb-12">
                    <span className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock3 size={16} />
                        {readTime}
                    </span>

                    <Button variant="ghost">
                        <Link href={`/blog/${slug}`}>
                            Read article
                            <ArrowUpRight size={16} />
                        </Link>
                    </Button>
                </CardContent>
            </Card>
        </motion.div>
    );
}
