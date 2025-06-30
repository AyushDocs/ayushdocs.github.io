import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { collection, getDocs } from "firebase/firestore";
import { useFirebase } from "../contexts/FirebaseContext";
import { ExternalLink, Github, Filter } from "lucide-react";
import { Helmet } from "react-helmet-async";

interface Project {
    id: string;
    title: string;
    description: string;
    image: string;
    technologies: string[];
    githubUrl: string;
    liveUrl: string;
    category: string;
}

const Projects: React.FC<{ isActive: boolean }> = ({ isActive }) => {
    {
        const [projects, setProjects] = useState<Project[]>([]);
        const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
        const [selectedFilter, setSelectedFilter] = useState("All");
        const [loading, setLoading] = useState(true);
        const { db } = useFirebase();

        const [ref, inView] = useInView({
            triggerOnce: true,
            threshold: 0.1,
        });

        // Mock data for demonstration (replace with Firebase data)
        const mockProjects: Project[] = [
            {
                id: "1",
                title: "E-Commerce Platform",
                description:
                    "A full-stack e-commerce platform built with React, Node.js, and MongoDB. Features include user authentication, payment integration, and admin dashboard.",
                image: "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800",
                technologies: ["React", "Node.js", "MongoDB", "Stripe"],
                githubUrl: "https://github.com",
                liveUrl: "https://example.com",
                category: "Web Development",
            },
            {
                id: "2",
                title: "Task Management App",
                description:
                    "A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
                image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800",
                technologies: ["React", "Firebase", "Material-UI"],
                githubUrl: "https://github.com",
                liveUrl: "https://example.com",
                category: "Web Development",
            },
            {
                id: "3",
                title: "Weather Forecast App",
                description:
                    "A mobile weather application that provides accurate weather forecasts with beautiful animations and location-based services.",
                image: "https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=800",
                technologies: ["React Native", "API Integration"],
                githubUrl: "https://github.com",
                liveUrl: "https://example.com",
                category: "Mobile Development",
            },
            {
                id: "4",
                title: "Machine Learning Model",
                description:
                    "A machine learning model for predicting stock prices using historical data and various algorithms including LSTM and Random Forest.",
                image: "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800",
                technologies: ["Python", "TensorFlow", "Pandas"],
                githubUrl: "https://github.com",
                liveUrl: "https://example.com",
                category: "Machine Learning",
            },
        ];
        useEffect(() => {
            const fetchProjects = async () => {
                try {
                    // Uncomment this when you have Firebase configured
                    // const querySnapshot = await getDocs(collection(db, 'projects'))
                    // const projectsData = querySnapshot.docs.map(doc => ({
                    //   id: doc.id,
                    //   ...doc.data()
                    // })) as Project[]

                    // For now, use mock data
                    setProjects(mockProjects);
                    setFilteredProjects(mockProjects);
                } catch (error) {
                    console.error("Error fetching projects:", error);
                    // Fallback to mock data
                    setProjects(mockProjects);
                    setFilteredProjects(mockProjects);
                } finally {
                    setLoading(false);
                }
            };

            fetchProjects();
        }, [db]);

        const categories = [
            "All",
            ...Array.from(new Set(projects.map((project) => project.category))),
        ];

        const handleFilterChange = (category: string) => {
            setSelectedFilter(category);
            if (category === "All") {
                setFilteredProjects(projects);
            } else {
                setFilteredProjects(
                    projects.filter((project) => project.category === category)
                );
            }
        };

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

        if (loading) {
            return (
                <section id="projects" className="section-padding">
                    {inView && isActive && (
                        <Helmet>
                            <title>Projects | Ayush Dubey</title>
                            <meta
                                name="description"
                                content="Explore Ayush Dubey's portfolio of projects, including web design, mobile apps, and brand identity work. See how Ayush crafts digital experiences."
                            />
                            <meta
                                name="keywords"
                                content="Ayush Dubey, projects, portfolio, web design, mobile apps, brand identity, React, Node.js"
                            />
                            <meta name="author" content="Ayush Dubey" />
                            <meta
                                property="og:title"
                                content="Projects | Ayush Dubey"
                            />
                            <meta
                                property="og:description"
                                content="Discover Ayush Dubey's portfolio of projects, showcasing expertise in web design, mobile apps, and brand identity."
                            />
                            <meta
                                property="og:image"
                                content="https://images.unsplash.com/photo-1522542550221-31fd19575a2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
                            />
                            <meta
                                property="og:url"
                                content="https://ayushdocs.github.io/ProfileWebsite/projects"
                            />
                            <meta property="og:type" content="website" />
                        </Helmet>
                    )}
                    <div className="max-w-7xl mx-auto text-center">
                        <div className="animate-pulse">
                            <div className="h-12 bg-secondary-200 dark:bg-secondary-700 rounded w-64 mx-auto mb-8"></div>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {[1, 2, 3].map((i) => (
                                    <div
                                        key={i}
                                        className="bg-secondary-200 dark:bg-secondary-700 rounded-lg h-96"
                                    ></div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            );
        }

        return (
            <section id="projects" className="section-padding">
                    <Helmet>
                {inView && isActive && (<>
                        <title>Projects | Ayush Dubey</title>
                        <meta
                            name="description"
                            content="Explore Ayush Dubey's portfolio of projects, including web design, mobile apps, and brand identity work. See how Ayush crafts digital experiences."
                        />
                        <meta
                            name="keywords"
                            content="Ayush Dubey, projects, portfolio, web design, mobile apps, brand identity, React, Node.js"
                        />
                        <meta name="author" content="Ayush Dubey" />
                        <meta
                            property="og:title"
                            content="Projects | Ayush Dubey"
                        />
                        <meta
                            property="og:description"
                            content="Discover Ayush Dubey's portfolio of projects, showcasing expertise in web design, mobile apps, and brand identity."
                        />
                        <meta
                            property="og:image"
                            content="https://images.unsplash.com/photo-1522542550221-31fd19575a2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
                        />
                        <meta
                            property="og:url"
                            content="https://ayushdocs.github.io/ProfileWebsite/projects"
                        />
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
                            My Projects
                        </h2>
                        <p className="text-xl text-secondary-600 dark:text-secondary-400 max-w-3xl mx-auto">
                            A showcase of my technical skills and creative
                            problem-solving abilities
                        </p>
                    </motion.div>

                    {/* Filter Buttons */}
                    <motion.div
                        variants={itemVariants}
                        className="flex flex-wrap justify-center gap-4 mb-12"
                    >
                        {categories.map((category) => (
                            <motion.button
                                key={category}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => handleFilterChange(category)}
                                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                                    selectedFilter === category
                                        ? "bg-primary-600 text-white shadow-lg"
                                        : "bg-secondary-100 dark:bg-secondary-800 text-secondary-700 dark:text-secondary-300 hover:bg-secondary-200 dark:hover:bg-secondary-700"
                                }`}
                            >
                                <Filter size={16} className="inline mr-2" />
                                {category}
                            </motion.button>
                        ))}
                    </motion.div>

                    {/* Projects Grid */}
                    <motion.div
                        variants={containerVariants}
                        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        {filteredProjects.map((project) => (
                            <motion.div
                                key={project.id}
                                variants={itemVariants}
                                whileHover={{ y: -10 }}
                                className="bg-white dark:bg-secondary-800 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
                            >
                                <div className="relative overflow-hidden">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <motion.a
                                            href={project.githubUrl}
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.9 }}
                                            className="p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors duration-200"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <Github size={16} />
                                        </motion.a>
                                        <motion.a
                                            href={project.liveUrl}
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.9 }}
                                            className="p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors duration-200"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <ExternalLink size={16} />
                                        </motion.a>
                                    </div>
                                </div>

                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-secondary-800 dark:text-secondary-200 mb-3">
                                        {project.title}
                                    </h3>
                                    <p className="text-secondary-600 dark:text-secondary-400 mb-4 line-clamp-3">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.technologies.map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-xs font-medium"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex space-x-4">
                                        <motion.a
                                            href={project.githubUrl}
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            className="flex-1 px-4 py-2 bg-secondary-100 dark:bg-secondary-700 text-secondary-700 dark:text-secondary-300 rounded-lg font-medium text-center hover:bg-secondary-200 dark:hover:bg-secondary-600 transition-colors duration-200"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <Github
                                                size={16}
                                                className="inline mr-2"
                                            />
                                            Code
                                        </motion.a>
                                        <motion.a
                                            href={project.liveUrl}
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg font-medium text-center hover:bg-primary-700 transition-colors duration-200"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <ExternalLink
                                                size={16}
                                                className="inline mr-2"
                                            />
                                            Live
                                        </motion.a>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>

                    {filteredProjects.length === 0 && (
                        <motion.div
                            variants={itemVariants}
                            className="text-center py-16"
                        >
                            <p className="text-xl text-secondary-500 dark:text-secondary-400">
                                No projects found for the selected category.
                            </p>
                        </motion.div>
                    )}
                </motion.div>
            </section>
        );
    }
};

export default Projects;
