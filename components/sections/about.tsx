"use client";

import { motion } from "motion/react";

const itemAnimation = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

export default function About() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <motion.p
          variants={itemAnimation}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-primary mb-3 text-sm font-medium tracking-widest uppercase"
        >
          About Me
        </motion.p>

        <motion.h2
          variants={itemAnimation}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl"
        >
          A little about my journey.
        </motion.h2>

        <motion.p
          variants={itemAnimation}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-muted-foreground max-w-3xl text-base leading-relaxed sm:text-lg"
        >
          I&apos;m an aspiring full-stack developer who enjoys building modern
          web applications and exploring how things work behind the scenes.
          I&apos;ve been learning frontend and backend technologies through
          hands-on projects, constantly improving my skills and turning ideas
          into working applications.
        </motion.p>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          variants={itemAnimation}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-12"
        >
          <h3 className="mb-5 text-lg font-semibold">
            Technologies I work with
          </h3>

          <div className="flex flex-wrap gap-3">
            {[
              "HTML",
              "CSS",
              "JavaScript",
              "TypeScript",
              "React",
              "Next.js",
              "Tailwind CSS",
              "Node.js",
              "Express",
              "MongoDB",
              "Git",
              "GitHub",
            ].map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: 0.6 + index * 0.07,
                }}
                className="bg-background text-muted-foreground hover:border-primary hover:text-foreground rounded-full border px-4 py-2 text-sm transition-colors"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
