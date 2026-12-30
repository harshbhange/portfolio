"use client";

import { motion } from "motion/react";

const itemAnimation = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

type BlogHeaderTypes = {
  subTitle?: string;
  mainTitle?: string;
  description?: string;
};

export default function BlogHeader({
  description,
  mainTitle,
  subTitle,
}: BlogHeaderTypes) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }}
      variants={itemAnimation}
      transition={{ duration: 0.6 }}
      className="mb-16"
    >
      <div className="flex flex-col gap-4">
        {subTitle && (
          <p className="text-primary mb-3 text-sm font-medium tracking-widest uppercase">
            {subTitle}
          </p>
        )}

        {mainTitle && (
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            {mainTitle}
          </h1>
        )}

        {description && (
          <p className="text-muted-foreground mt-5 max-w-2xl leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </motion.div>
  );
}
