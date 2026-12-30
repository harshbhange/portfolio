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
import { BlogCardProps } from "@/types";

const itemAnimation = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function BlogCard({
  title,
  description,
  category,
  date,
  readTime,
  slug,
  index = 0,
}: BlogCardProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.15 }}
      variants={itemAnimation}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
      }}
    >
      <Card className="group hover:border-primary/50 h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
        <CardHeader>
          <div className="mb-3 flex items-center justify-between">
            <Badge variant="secondary">{category}</Badge>

            <span className="text-muted-foreground text-xs">{date}</span>
          </div>

          <CardTitle className="group-hover:text-primary text-xl transition-colors">
            {title}
          </CardTitle>

          <CardDescription className="leading-relaxed">
            {description}
          </CardDescription>
        </CardHeader>

        <CardContent className="flex items-center justify-between">
          <span className="text-muted-foreground flex items-center gap-2 text-sm">
            <Clock3 size={15} />
            {readTime}
          </span>

          <Button variant="ghost">
            <Link
              className="flex w-full flex-row items-center gap-2"
              href={`/blog/${slug}`}
            >
              Read more
              <ArrowUpRight size={16} />
            </Link>
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
