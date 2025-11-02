'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function About() {
  return (
    <section
      id="about"
      className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-[#112240]"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-4">
            <span className="text-primary-600 dark:text-primary-400 font-mono text-xl md:text-2xl">
              01.
            </span>
            <span>About Me</span>
            <span className="flex-1 h-px bg-gray-300 dark:bg-gray-700"></span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6 text-gray-700 dark:text-gray-300 leading-relaxed"
          >
            <p className="text-lg">
              Hello! I&apos;m Adithya, a Senior Software Developer based in{' '}
              <span className="text-primary-600 dark:text-primary-400 font-semibold">
                India
              </span>
              , with over 6 years of experience building exceptional digital experiences.
            </p>

            <p>
              I specialize in full-stack development with a strong focus on frontend
              technologies. My expertise lies in creating scalable, performant, and
              user-friendly applications using modern web and mobile technologies.
            </p>

            <p>
              Throughout my career, I&apos;ve had the opportunity to work on diverse
              projects ranging from IoT systems and enterprise CRM applications to
              healthcare platforms and mobile apps. I&apos;m passionate about writing
              clean, maintainable code and implementing best practices that drive
              performance improvements.
            </p>

            <p>
              Here are a few technologies I&apos;ve been working with recently:
            </p>

            <ul className="grid grid-cols-2 gap-2 text-sm font-mono">
              <li className="flex items-center gap-2">
                <span className="text-primary-600 dark:text-primary-400">▹</span>
                React.js & Next.js
              </li>
              <li className="flex items-center gap-2">
                <span className="text-primary-600 dark:text-primary-400">▹</span>
                TypeScript
              </li>
              <li className="flex items-center gap-2">
                <span className="text-primary-600 dark:text-primary-400">▹</span>
                React Native
              </li>
              <li className="flex items-center gap-2">
                <span className="text-primary-600 dark:text-primary-400">▹</span>
                Node.js
              </li>
              <li className="flex items-center gap-2">
                <span className="text-primary-600 dark:text-primary-400">▹</span>
                Socket.IO
              </li>
              <li className="flex items-center gap-2">
                <span className="text-primary-600 dark:text-primary-400">▹</span>
                Tailwind CSS
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-full max-w-md mx-auto aspect-square">
              <div className="absolute inset-0 border-2 border-primary-600 dark:border-primary-400 rounded-lg transform rotate-6 hover:rotate-3 transition-transform duration-300"></div>
              <div className="relative w-full h-full rounded-lg overflow-hidden bg-gray-200 dark:bg-gray-800">
                <Image
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80"
                  alt="Adithya Baliga B"
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-300"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

