import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Code, Database, Globe, Smartphone, Brain, Zap } from "lucide-react";
import { Helmet } from "react-helmet-async";

const About: React.FC<{ isActive: boolean }> = ({ isActive }) => {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    const skills = [
        { name: "Frontend Development", icon: Globe, level: 90 },
        { name: "Backend Development", icon: Database, level: 85 },
        { name: "Mobile Development", icon: Smartphone, level: 75 },
        { name: "Data Structures & Algorithms", icon: Brain, level: 88 },
        { name: "Problem Solving", icon: Zap, level: 92 },
        { name: "Full Stack Development", icon: Code, level: 87 },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                delayChildren: 0.3,
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.5,
            },
        },
    };
    return (
        <section
            id="about"
            className="section-padding bg-secondary-50 dark:bg-secondary-800/50"
        >
                <Helmet>
            {inView && isActive && (<>
                    <title>About | Ayush Dubey</title>
                    <meta
                        name="description"
                        content="Learn more about Ayush Dubey, a passionate designer and developer with over 5 years of experience crafting digital experiences."
                    />
                    <meta
                        name="keywords"
                        content="Ayush Dubey, designer, developer, web development, React, Node.js, digital experiences"
                    />
                    <meta property="og:title" content="About | Ayush Dubey" />
                    <meta
                        property="og:description"
                        content="Discover Ayush Dubey's journey as a designer and developer, with expertise in building scalable web applications."
                    />
                    <meta property="og:url" content="%PUBLIC_URL%/about" />
                    <meta property="og:type" content="website" />
                </>)}
                </Helmet>
            <motion.div
                ref={ref}
                variants={containerVariants}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                className="max-w-7xl mx-auto"
            >
                <motion.div
                    variants={itemVariants}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl lg:text-5xl font-bold gradient-text mb-6">
                        About Me
                    </h2>
                    <p className="text-xl text-secondary-600 dark:text-secondary-400 max-w-3xl mx-auto">
                        Passionate computer science student with a love for
                        innovation and problem-solving
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* About Text */}
                    <motion.div variants={itemVariants} className="space-y-6">
                        <div className="prose prose-lg dark:prose-invert max-w-none">
                            <p className="text-secondary-700 dark:text-secondary-300 leading-relaxed">
                                I'm a dedicated BTech Computer Science student
                                at Punjab Engineering College (PEC), one of
                                India's premier engineering institutions. My
                                journey in technology began with curiosity and
                                has evolved into a passion for creating
                                innovative solutions that make a real impact.
                            </p>

                            <p className="text-secondary-700 dark:text-secondary-300 leading-relaxed">
                                With a strong foundation in computer science
                                fundamentals and hands-on experience in modern
                                technologies, I enjoy tackling complex problems
                                and turning ideas into reality. I'm particularly
                                interested in web development, mobile
                                applications, and emerging technologies like AI
                                and machine learning.
                            </p>

                            <p className="text-secondary-700 dark:text-secondary-300 leading-relaxed">
                                When I'm not coding, you can find me exploring
                                new technologies, contributing to open-source
                                projects, or sharing my knowledge through
                                technical blogs. I believe in continuous
                                learning and staying updated with the latest
                                industry trends.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            {[
                                "React",
                                "TypeScript",
                                "Node.js",
                                "Python",
                                "Java",
                                "Firebase",
                                "MongoDB",
                                "Git",
                            ].map((tech) => (
                                <motion.span
                                    key={tech}
                                    whileHover={{ scale: 1.05 }}
                                    className="px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium"
                                >
                                    {tech}
                                </motion.span>
                            ))}
                        </div>
                    </motion.div>

                    {/* Skills */}
                    <motion.div variants={itemVariants} className="space-y-8">
                        <h3 className="text-2xl font-bold text-secondary-800 dark:text-secondary-200 mb-8">
                            Skills & Expertise
                        </h3>

                        <div className="space-y-6">
                            {skills.map((skill, index) => (
                                <motion.div
                                    key={skill.name}
                                    variants={itemVariants}
                                    className="space-y-2"
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center space-x-3">
                                            <div className="p-2 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
                                                <skill.icon
                                                    size={20}
                                                    className="text-primary-600 dark:text-primary-400"
                                                />
                                            </div>
                                            <span className="font-medium text-secondary-800 dark:text-secondary-200">
                                                {skill.name}
                                            </span>
                                        </div>
                                        <span className="text-sm text-secondary-600 dark:text-secondary-400">
                                            {skill.level}%
                                        </span>
                                    </div>

                                    <div className="w-full bg-secondary-200 dark:bg-secondary-700 rounded-full h-2">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={
                                                inView
                                                    ? {
                                                          width: `${skill.level}%`,
                                                      }
                                                    : { width: 0 }
                                            }
                                            transition={{
                                                duration: 1,
                                                delay: index * 0.1,
                                            }}
                                            className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full"
                                        />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
};

export default About;
