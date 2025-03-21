"use client";

import { motion } from "framer-motion";
import { Code, Layout, Palette, Sparkles, Zap } from "lucide-react";

export default function Skills() {
  const skills = [
    {
      category: "Frontend",
      icon: <Code className="h-6 w-6" />,
      items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3"],
    },
    {
      category: "UI/UX",
      icon: <Layout className="h-6 w-6" />,
      items: [
        "Figma",
        "Responsive Design",
        "Wireframing",
        "Prototyping",
        "User Testing",
      ],
    },
    {
      category: "Animation",
      icon: <Sparkles className="h-6 w-6" />,
      items: ["Framer Motion", "CSS Animations", "GSAP", "Lottie", "Three.js"],
    },
    {
      category: "Styling",
      icon: <Palette className="h-6 w-6" />,
      items: [
        "Tailwind CSS",
        "Styled Components",
        "SASS/SCSS",
        "CSS Modules",
        "Material UI",
      ],
    },
    {
      category: "Performance",
      icon: <Zap className="h-6 w-6" />,
      items: [
        "Lazy Loading",
        "Code Splitting",
        "Optimization",
        "Accessibility",
        "SEO",
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <section
      id="skills"
      className="py-20 bg-muted/30 -mx-4 px-4 rounded-lg min-h-screen"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-12 text-center"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Skills & Expertise
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          My technical toolkit and areas of expertise in frontend development,
          UI/UX design, and animation.
        </p>
      </motion.div>

      <motion.div
        className="flex justify-center items-center h-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 justify-center mx-auto">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="w-full max-w-[400px] bg-background rounded-lg p-8 shadow-sm border"
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <div className="flex items-center mb-4">
                <div className="p-2 rounded-md bg-primary/10 text-primary mr-3">
                  {skill.icon}
                </div>
                <h3 className="text-xl font-semibold">{skill.category}</h3>
              </div>
              <ul className="space-y-2">
                {skill.items.map((item, itemIndex) => (
                  <motion.li
                    key={itemIndex}
                    className="flex items-center text-muted-foreground"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * itemIndex }}
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mr-2" />
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        className="mt-16 p-6 bg-background rounded-lg border shadow-sm"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ delay: 0.4 }}
      >
        <h3 className="text-xl font-semibold mb-4 text-center">
          Experience Timeline
        </h3>
        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gray-300" />

          {[
            {
              year: "2022 - 2024",
              title: "Frontend Developer",
              company: "Cognizant",
            },
            {
              year: "2019 - 2022",
              title: "Bug Bounty Hunter",
              company: "Freelancer",
            },
          ].map((experience, index) => (
            <motion.div
              key={index}
              className="relative mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 * index }}
            >
              <div
                className={`flex items-center ${
                  index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                } md:flex-row`}
              >
                <div className="w-1/2 md:w-5/12 px-4">
                  <div className="bg-primary/10 p-4 rounded-lg">
                    <h4 className="font-medium">{experience.title}</h4>
                    <p className="text-sm text-muted-foreground">
                      {experience.company}
                    </p>
                  </div>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center justify-center">
                  <div className="h-4 w-4 rounded-full bg-secondary border-4 border-background" />
                </div>
                <div className="w-1/2 md:w-5/12 px-4">
                  <p className="font-medium">{experience.year}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
