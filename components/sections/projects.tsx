"use client";

import { motion } from "motion/react";

const projects = [
  {
    title: "Spendly",
    description:
      "An expense tracker with authentication, transaction management, and a financial dashboard.",
    tech: ["React", "TypeScript", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/harshbhange/spendly",
    live: "https://spendly-nine-tau.vercel.app/",
  },
  {
    title: "Full-Stack Todo",
    description:
      "A task management application with user authentication and personal task management.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB"],
    github: "https://github.com/harshbhange/todo-fullstack",
    live: null,
  },
  {
    title: "Weather App",
    description:
      "A weather application that fetches weather information using an external API.",
    tech: ["HTML", "CSS", "JavaScript", "Weather API"],
    github: "https://github.com/harshbhange/weather-app",
    live: "https://weather-app-dev-a307.vercel.ap",
  },
];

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

export default function Projects() {
  return (
    <section id="projects" className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          variants={itemAnimation}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-primary mb-3 text-sm font-medium tracking-widest uppercase"
        >
          My Work
        </motion.p>

        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          variants={itemAnimation}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl"
        >
          Projects I&apos;ve built.
        </motion.h2>

        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          variants={itemAnimation}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-muted-foreground mb-12 max-w-2xl"
        >
          Here are some of the projects I&apos;ve worked on while learning and
          exploring web development.
        </motion.p>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.1 }}
              variants={itemAnimation}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}
              className="bg-card hover:border-primary/50 rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <h3 className="mb-3 text-xl font-semibold">{project.title}</h3>

              <p className="text-muted-foreground mb-5 text-sm leading-relaxed">
                {project.description}
              </p>

              <div className="mb-6 flex flex-wrap gap-2">
                {project.tech.map((technology) => (
                  <span
                    key={technology}
                    className="text-muted-foreground rounded-full border px-3 py-1 text-xs"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <div className="flex gap-4 text-sm font-medium">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  GitHub ↗
                </a>

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    Live Demo ↗
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
