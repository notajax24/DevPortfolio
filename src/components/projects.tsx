"use client";
import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

import project1 from "../../public/project1.png";
import project2 from "../../public/project2.png";
import project3 from "../../public/project3.png";

export default function Projects() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const projects = [
    {
      title: "Fitness Club",
      description:
        "A responsive fitness website where users can explore workout plans, diet plans, and track progress.",
      image: project1,
      tags: ["Vite.js", "Tailwind CSS"],
      demoUrl: "https://tfcnashik.vercel.app",
      repoUrl: "https://github.com/notajax24/TFC",
    },
    {
      title: "Instagram Video Downloader",
      description:
        "A website that allows users to download Instagram videos using a simple and clean interface, powered by Vite.js, Tailwind CSS, Node.js, Cloudinary, and Clerk SIgn authentication.",
      image: project2,
      tags: [
        "Vite.js",
        "Tailwind CSS",
        "Node.js",
        "Cloudinary",
        "Clerk SIgn Auth",
      ],
      demoUrl: "https://savemyreels.vercel.app/",
      repoUrl: "https://github.com/notajax24/savemyreels-frontend",
    },
    {
      title: "Art Portfolio ",
      description:
        "A personal art portfolio showcasing my artwork, projects, and artistic journey, built using Vite.js and Tailwind CSS.",
      image: project3,
      tags: ["Vite.js", "Tailwind CSS"],
      demoUrl: "https://aksharamarts.vercel.app/",
      repoUrl: "https://github.com/notajax24/AksharamArts-Portfolio",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <section id="projects" className="py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-12 text-center"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Featured Projects
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          A selection of my recent work showcasing my skills in UI/UX design,
          animation, and frontend development.
        </p>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {projects.map((project, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <Card className="h-full overflow-hidden group">
              <div className="relative overflow-hidden">
                <motion.div
                  className="relative w-full h-48"
                  animate={{
                    scale: hoveredIndex === index ? 1.05 : 1,
                  }}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    style={{ objectFit: "cover" }}
                    className="transition-transform duration-500 "
                  />
                </motion.div>
                <div className="absolute inset-0  backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="flex gap-4">
                    <Button
                      className="text-white"
                      size="sm"
                      variant="secondary"
                      asChild
                    >
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                      </a>
                    </Button>
                    <Button
                      className="text-white"
                      size="sm"
                      variant="outline"
                      asChild
                    >
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="mr-2 h-4 w-4" /> Code
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
              <CardHeader>
                <CardTitle>{project.title}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardFooter>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <Badge key={tagIndex} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        className="mt-12 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6 }}
      >
        <Button variant="outline" asChild>
          <a
            href="https://github.com/notajax24"
            target="_blank"
            rel="noopener noreferrer"
          >
            View More on GitHub <Github className="ml-2 h-4 w-4" />
          </a>
        </Button>
      </motion.div>
    </section>
  );
}
