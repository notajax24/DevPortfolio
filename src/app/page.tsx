import Hero from "@/components/hero";
import Navbar from "@/components/navbar";
import Projects from "@/components/projects";
import Skills from "@/components/skills";
import Contact from "@/components/contact";
import React from "react";
import { motion } from "motion/react";

import { FloatingDock } from "@/components/ui/floating-dock";

import {
  IconBrandGithub,
  IconBrandInstagram,
  IconBrandX,
  IconExchange,
  IconFile,
  IconHome,
  IconMail,
} from "@tabler/icons-react";

export default function Home() {
  const links = [
    {
      title: "Home",
      icon: (
        <IconHome className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "Home",
    },

    {
      title: "Resume",
      icon: (
        <IconFile className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "https://hzeymq.staticfast.com/",
    },
    {
      title: "Instagram",
      icon: (
        <IconBrandInstagram className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "#",
    },

    {
      title: "Mail",
      icon: (
        <IconMail className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "#",
    },

    {
      title: "Twitter",
      icon: (
        <IconBrandX className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "https://x.com/Ajay_jachak24",
    },
    {
      title: "GitHub",
      icon: (
        <IconBrandGithub className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "https://github.com/notajax24",
    },
  ];

  return (
    <main className="relative min-h-screen w-full overflow-hidden ">
      <div className="container relative z-10 mx-auto px-4 py-8">
        <FloatingDock
          desktopClassName="hidden md:flex justify-center fixed bottom-8 left-1/2 -translate-x-1/2 z-1"
          mobileClassName="flex justify-center fixed bottom-8 right-4 -translate-x-1/2"
          items={links}
        ></FloatingDock>
        <Navbar />
        <Hero />
        <Projects />
        <Skills />
        <Contact />
      </div>
    </main>
  );
}
