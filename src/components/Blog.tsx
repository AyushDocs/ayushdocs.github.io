import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Calendar, Clock, Search, ExternalLink } from "lucide-react";
import {Helmet} from "react-helmet-async";

interface BlogPost {
    id: string;
    title: string;
    excerpt: string;
    publishedAt: string;
    readTime: string;
    url: string;
    categories: string[];
    thumbnail: string;
}

const Blog: React.FC<{isActive:boolean} > = () => {
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [filteredPosts, setFilteredPosts] = useState<BlogPost[]>([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);

    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    // Mock blog posts (replace with Medium RSS feed or Firebase data)
    const mockPosts: BlogPost[] = [
        {
            id: "1",
            title: "Getting Started with React and TypeScript",
            excerpt:
                "Learn how to set up a modern React application with TypeScript, including best practices for type safety and component architecture.",
            publishedAt: "2024-01-15",
            readTime: "5 min read",
            url: "https://medium.com/@yourhandle/getting-started-with-react-typescript",
            categories: ["React", "TypeScript", "Web Development"],
            thumbnail:
                "https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?auto=compress&cs=tinysrgb&w=800",
        },
        {
            id: "2",
            title: "Building Scalable APIs with Node.js",
            excerpt:
                "Explore advanced techniques for building robust and scalable REST APIs using Node.js, Express, and modern JavaScript patterns.",
            publishedAt: "2024-01-10",
            readTime: "8 min read",
            url: "https://medium.com/@yourhandle/building-scalable-apis-nodejs",
            categories: ["Node.js", "API", "Backend"],
            thumbnail:
                "https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=800",
        },
        {
            id: "3",
            title: "Machine Learning Fundamentals for Developers",
            excerpt:
                "A comprehensive guide to understanding machine learning concepts and implementing your first ML model using Python and scikit-learn.",
            publishedAt: "2024-01-05",
            readTime: "12 min read",
            url: "https://medium.com/@yourhandle/ml-fundamentals-developers",
            categories: ["Machine Learning", "Python", "AI"],
            thumbnail:
                "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800",
        },
        {
            id: "4",
            title: "Firebase vs. Traditional Databases: A Comparison",
            excerpt:
                "Compare Firebase with traditional databases, exploring use cases, performance considerations, and when to choose each option.",
            publishedAt: "2023-12-28",
            readTime: "6 min read",
            url: "https://medium.com/@yourhandle/firebase-vs-traditional-databases",
            categories: ["Firebase", "Database", "Backend"],
            thumbnail:
                "https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=800",
        },
    ];

    useEffect(() => {
        const fetchBlogPosts = async () => {
            try {
                // TODO: Implement Medium RSS feed parsing or Firebase integration
                // For now, use mock data
                setPosts(mockPosts);
                setFilteredPosts(mockPosts);
            } catch (error) {
                console.error("Error fetching blog posts:", error);
                setPosts(mockPosts);
                setFilteredPosts(mockPosts);
            } finally {
                setLoading(false);
            }
        };

        fetchBlogPosts();
    }, []);

    useEffect(() => {
        const filtered = posts.filter(
            (post) =>
                post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                post.categories.some((category) =>
                    category.toLowerCase().includes(searchTerm.toLowerCase())
                )
        );
        setFilteredPosts(filtered);
        
    }, [searchTerm, posts]);

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
        });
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
            <section
                id="blog"
                className="section-padding bg-secondary-50 dark:bg-secondary-800/50"
            >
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
        <section
            id="blog"
            className="section-padding bg-secondary-50 dark:bg-secondary-800/50"
        >
                <Helmet>
            {inView && (<>
                    <title>Blog | Ayush Dubey</title>
                    <meta
                        name="description"
                        content="Welcome to my blog! Here, I share insights, tips, and stories about web development, design, and technology. Join me on this journey of learning and discovery."
                    />
                    <meta
                        name="keywords"
                        content="blog, web development, design, technology, insights, tips"
                    />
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
                        Latest Blog Posts
                    </h2>
                    <p className="text-xl text-secondary-600 dark:text-secondary-400 max-w-3xl mx-auto mb-8">
                        Sharing insights, tutorials, and thoughts on technology
                        and development
                    </p>

                    {/* Search Bar */}
                    <div className="max-w-md mx-auto relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="h-5 w-5 text-secondary-400" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search posts..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="block w-full pl-10 pr-3 py-3 border border-secondary-300 dark:border-secondary-600 rounded-full leading-5 bg-white dark:bg-secondary-800 text-secondary-900 dark:text-secondary-100 placeholder-secondary-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                        />
                    </div>
                </motion.div>

                {/* Blog Posts Grid */}
                <motion.div
                    variants={containerVariants}
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {filteredPosts.map((post) => (
                        <motion.article
                            key={post.id}
                            variants={itemVariants}
                            whileHover={{ y: -10 }}
                            className="bg-white dark:bg-secondary-800 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
                        >
                            <div className="relative overflow-hidden">
                                <img
                                    src={post.thumbnail}
                                    alt={post.title}
                                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <motion.a
                                        href={post.url}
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
                                <div className="flex items-center space-x-4 text-sm text-secondary-500 dark:text-secondary-400 mb-3">
                                    <div className="flex items-center space-x-1">
                                        <Calendar size={14} />
                                        <span>
                                            {formatDate(post.publishedAt)}
                                        </span>
                                    </div>
                                    <div className="flex items-center space-x-1">
                                        <Clock size={14} />
                                        <span>{post.readTime}</span>
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold text-secondary-800 dark:text-secondary-200 mb-3 line-clamp-2">
                                    {post.title}
                                </h3>

                                <p className="text-secondary-600 dark:text-secondary-400 mb-4 line-clamp-3">
                                    {post.excerpt}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-4">
                                    {post.categories.map((category) => (
                                        <span
                                            key={category}
                                            className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-xs font-medium"
                                        >
                                            {category}
                                        </span>
                                    ))}
                                </div>

                                <motion.a
                                    href={post.url}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors duration-200"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Read More
                                    <ExternalLink size={16} className="ml-2" />
                                </motion.a>
                            </div>
                        </motion.article>
                    ))}
                </motion.div>

                {filteredPosts.length === 0 && (
                    <motion.div
                        variants={itemVariants}
                        className="text-center py-16"
                    >
                        <p className="text-xl text-secondary-500 dark:text-secondary-400">
                            No blog posts found matching your search.
                        </p>
                    </motion.div>
                )}

                {/* View All Posts Button */}
                <motion.div
                    variants={itemVariants}
                    className="text-center mt-12"
                >
                    <motion.a
                        href="https://medium.com/@yourhandle"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        View All Posts on Medium
                        <ExternalLink size={20} className="ml-2" />
                    </motion.a>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Blog;
