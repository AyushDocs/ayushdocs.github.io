import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Mail, Github, Linkedin, MapPin, Phone, Send } from "lucide-react";
import emailjs from "@emailjs/browser";
import profileImg from "../assets/profile.jpg";

const Contact: React.FC<{ isActive: boolean }> = ({ isActive }) => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    const handleInputChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        emailjs
            .send(
                "ayush_profile",
                "emailjs_template_profile",
                {
                    user_email: formData.email,
                    message: formData.message,
                    user_name: formData.name,
                    subject: formData.subject,
                },
                "OYVS88f1t935G1y1e"
            )
            .then(
                () => {
                    setFormData({
                        name: "",
                        email: "",
                        subject: "",
                        message: "",
                    });
                    alert("Message sent successfully!");
                },
                (error) => {
                    alert("Failed to send the message. Please try again.");
                    console.log(error);
                }
            );

        console.log("Form submitted:", formData);
        setFormData({ name: "", email: "", subject: "", message: "" });
        setIsSubmitting(false);
    };

    const contactInfo = [
        {
            icon: Mail,
            label: "Email",
            value: "ayushalokdubey@gmail.com",
            href: "mailto:ayushalokdubey@gmail.com",
        },
        {
            icon: Github,
            label: "GitHub",
            value: "github.com/AyushDocs",
            href: "https://github.com/AyushDocs",
        },
        {
            icon: Linkedin,
            label: "LinkedIn",
            value: "linkedin.com/in/ayushdubeyad",
            href: "https://linkedin.com/in/ayushdubeyad",
        },
        {
            icon: MapPin,
            label: "Location",
            value: "Chandigarh, India",
            href: null,
        },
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
        <section id="contact" className="section-padding">
                <Helmet>
            {inView && isActive && (<>
                    <title>Contact | Ayush Dubey</title>
                    <meta
                        name="description"
                        content="Get in touch with Ayush Dubey, a passionate designer and developer. Fill out the contact form to send your message."
                    />
                    <meta
                        name="keywords"
                        content="Ayush Dubey, contact, designer, developer, web development, React, Node.js"
                    />
                    <meta name="author" content="Ayush Dubey" />
                    <meta property="og:title" content="Contact | Ayush Dubey" />
                    <meta
                        property="og:description"
                        content="Reach out to Ayush Dubey for inquiries, collaborations, or project discussions. Fill out the contact form to connect."
                    />
                    <meta property="og:image" content={profileImg} />
                    <meta
                        property="og:url"
                        content="https://ayushdocs.github.io/ProfileWebsite/contact"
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
                        Get In Touch
                    </h2>
                    <p className="text-xl text-secondary-600 dark:text-secondary-400 max-w-3xl mx-auto">
                        I'm always open to discussing new opportunities,
                        interesting projects, or just having a chat about
                        technology
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-16">
                    {/* Contact Information */}
                    <motion.div variants={itemVariants} className="space-y-8">
                        <div>
                            <h3 className="text-2xl font-bold text-secondary-800 dark:text-secondary-200 mb-6">
                                Let's Connect
                            </h3>
                            <p className="text-secondary-600 dark:text-secondary-400 mb-8 leading-relaxed">
                                Whether you have a project in mind, want to
                                collaborate, or just want to say hello, I'd love
                                to hear from you. Feel free to reach out through
                                any of the channels below or use the contact
                                form.
                            </p>
                        </div>

                        <div className="space-y-6">
                            {contactInfo.map((item) => (
                                <motion.div
                                    key={item.label}
                                    whileHover={{ x: 10 }}
                                    className="flex items-center space-x-4 p-4 bg-secondary-50 dark:bg-secondary-800 rounded-lg"
                                >
                                    <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
                                        <item.icon
                                            size={24}
                                            className="text-primary-600 dark:text-primary-400"
                                        />
                                    </div>
                                    <div>
                                        <p className="font-medium text-secondary-800 dark:text-secondary-200">
                                            {item.label}
                                        </p>
                                        {item.href ? (
                                            <a
                                                href={item.href}
                                                target={
                                                    item.href.startsWith("http")
                                                        ? "_blank"
                                                        : undefined
                                                }
                                                rel={
                                                    item.href.startsWith("http")
                                                        ? "noopener noreferrer"
                                                        : undefined
                                                }
                                                className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors duration-200"
                                            >
                                                {item.value}
                                            </a>
                                        ) : (
                                            <p className="text-secondary-600 dark:text-secondary-400">
                                                {item.value}
                                            </p>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Social Links */}
                        <div className="pt-8">
                            <h4 className="text-lg font-semibold text-secondary-800 dark:text-secondary-200 mb-4">
                                Follow Me
                            </h4>
                            <div className="flex space-x-4">
                                {[
                                    {
                                        icon: Github,
                                        href: "https://github.com/AyushDocs",
                                        label: "GitHub",
                                    },
                                    {
                                        icon: Linkedin,
                                        href: "https://linkedin.com/in/ayushdubeyad",
                                        label: "LinkedIn",
                                    },
                                    {
                                        icon: Mail,
                                        href: "mailto:ayushalokdubey@gmail.com",
                                        label: "Email",
                                    },
                                ].map(({ icon: Icon, href, label }) => (
                                    <motion.a
                                        key={label}
                                        href={href}
                                        whileHover={{ scale: 1.1, y: -2 }}
                                        whileTap={{ scale: 0.9 }}
                                        className="p-3 bg-secondary-100 dark:bg-secondary-800 rounded-full text-secondary-700 dark:text-secondary-300 hover:bg-primary-100 dark:hover:bg-primary-900 hover:text-primary-600 dark:hover:text-primary-400 transition-all duration-300"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={label}
                                    >
                                        <Icon size={24} />
                                    </motion.a>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div variants={itemVariants}>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label
                                        htmlFor="name"
                                        className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2"
                                    >
                                        Name *
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 border border-secondary-300 dark:border-secondary-600 rounded-lg bg-white dark:bg-secondary-800 text-secondary-900 dark:text-secondary-100 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200"
                                        placeholder="Your Name"
                                    />
                                </div>
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2"
                                    >
                                        Email *
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 border border-secondary-300 dark:border-secondary-600 rounded-lg bg-white dark:bg-secondary-800 text-secondary-900 dark:text-secondary-100 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200"
                                        placeholder="ayushalokdubey@gmail.com"
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="subject"
                                    className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2"
                                >
                                    Subject *
                                </label>
                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-3 border border-secondary-300 dark:border-secondary-600 rounded-lg bg-white dark:bg-secondary-800 text-secondary-900 dark:text-secondary-100 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200"
                                    placeholder="What's this about?"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="message"
                                    className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2"
                                >
                                    Message *
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    required
                                    rows={6}
                                    className="w-full px-4 py-3 border border-secondary-300 dark:border-secondary-600 rounded-lg bg-white dark:bg-secondary-800 text-secondary-900 dark:text-secondary-100 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200 resize-none"
                                    placeholder="Tell me about your project or just say hello!"
                                />
                            </div>

                            <motion.button
                                type="submit"
                                disabled={isSubmitting}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                            >
                                {isSubmitting ? (
                                    <>
                                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                        <span>Sending...</span>
                                    </>
                                ) : (
                                    <>
                                        <Send size={20} />
                                        <span>Send Message</span>
                                    </>
                                )}
                            </motion.button>
                        </form>
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
};

export default Contact;
