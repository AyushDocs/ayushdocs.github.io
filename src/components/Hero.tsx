import profileImg from '../assets/profile.jpg'
import React, { useEffect } from 'react'
import { inView, motion } from 'framer-motion'
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react'
import { Helmet } from 'react-helmet-async'
import { useInView } from 'react-intersection-observer'

const Hero: React.FC<{ isActive: boolean }> = ({ isActive }) => {
  const [ref, inView] = useInView({
      triggerOnce: true,
      threshold: 0.1
    })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  }
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <Helmet>
        {inView && isActive && (
          <>
            <title>Ayush Dubey - Full Stack dev</title>
            <meta name='keywords' content='Ayush Dubey, contact, designer, developer, web development, React, Node.js' />
            <meta name='author' content='Ayush Dubey' />
            <meta property='og:title' content='Ayush Dubey - Full Stack dev' />
            <meta property='og:image' content={profileImg} />
            <meta property='og:type' content='website' />
          </>
        )}
      </Helmet>
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto section-padding text-center"
      >
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Text Content */}
          <div className="flex-1 space-y-8">
            <motion.div variants={itemVariants}>
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                Hi, I'm
                <span className="gradient-text">
                  Ayush Dubey
                </span>
              </h1>
            </motion.div>

            <motion.div variants={itemVariants}>
              <h2 className="text-2xl lg:text-3xl text-secondary-600 dark:text-secondary-400 font-medium">
                BTech Computer Science Student
              </h2>
              <p className="text-lg text-secondary-500 dark:text-secondary-500 mt-2">
                Punjab Engineering College (PEC)
              </p>
            </motion.div>

            <motion.div variants={itemVariants}>
              <p className="text-xl text-secondary-700 dark:text-secondary-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Passionate about creating innovative solutions through code. 
                Exploring the intersection of technology and creativity to build 
                meaningful digital experiences.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap justify-center lg:justify-start gap-4">
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                View My Work
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border-2 border-primary-600 text-primary-600 dark:text-primary-400 rounded-full font-semibold hover:bg-primary-600 hover:text-white transition-all duration-300"
              >
                Get In Touch
              </motion.a>
            </motion.div>

            <motion.div variants={itemVariants} className="flex justify-center lg:justify-start space-x-6">
              {[
                { icon: Github, href: 'https://github.com/AyushDocs', label: 'GitHub' },
                { icon: Linkedin, href: 'https://linkedin.com/in/ayushdubeyad', label: 'LinkedIn' },
                { icon: Mail, href: 'mailto:ayushalokdubey@gmail.com', label: 'Email' }
              ].map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 bg-secondary-100 dark:bg-secondary-800 rounded-full text-secondary-700 dark:text-secondary-300 hover:bg-primary-100 dark:hover:bg-primary-900 hover:text-primary-600 dark:hover:text-primary-400 transition-all duration-300"
                  aria-label={label}
                >
                  <Icon size={24} />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Profile Image */}
          <motion.div
            variants={itemVariants}
            className="flex-shrink-0"
          >
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-primary-500 via-accent-500 to-primary-600 p-1"
              >
                <div className="w-full h-full rounded-full bg-white dark:bg-secondary-900"></div>
              </motion.div>
              <div className="relative w-80 h-80 lg:w-96 lg:h-96 rounded-md overflow-hidden bg-gradient-to-br from-secondary-100 to-secondary-200 dark:from-secondary-800 dark:to-secondary-700 flex items-center justify-center">
                <img src={profileImg} alt="Profile" />
                <div className="absolute inset-0 flex items-center justify-center">
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          variants={itemVariants}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center space-y-2 text-secondary-500 dark:text-secondary-400"
          >
            <span className="text-sm font-medium">Scroll Down</span>
            <ChevronDown size={24} />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero