'use client';

import { motion } from 'framer-motion';
import { skills } from '@/data/skills';
import { Skill } from '@/types';

const categoryLabels: Record<Skill['category'], string> = {
  frontend: 'Frontend',
  backend: 'Backend',
  mobile: 'Mobile',
  tools: 'Tools & DevOps',
  other: 'Other Technologies',
};

const proficiencyColors = {
  advanced: 'bg-green-500',
  intermediate: 'bg-yellow-500',
  beginner: 'bg-blue-500',
};

export default function Skills() {
  const categories = Array.from(new Set(skills.map((skill) => skill.category)));

  return (
    <section
      id="skills"
      className="py-20 md:py-32 px-4 sm:px-6 lg:px-8"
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
              02.
            </span>
            <span>Skills & Technologies</span>
            <span className="flex-1 h-px bg-gray-300 dark:bg-gray-700"></span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl">
            A comprehensive overview of the technologies and tools I work with to build
            modern applications.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, categoryIndex) => {
            const categorySkills = skills.filter((skill) => skill.category === category);

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                className="bg-white dark:bg-[#112240] p-6 rounded-lg border border-gray-200 dark:border-gray-800 hover:border-primary-500 dark:hover:border-primary-500 transition-colors shadow-sm hover:shadow-lg"
              >
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  {categoryLabels[category]}
                </h3>
                <div className="space-y-3">
                  {categorySkills.map((skill) => (
                    <div key={skill.name} className="flex items-center justify-between">
                      <span className="text-gray-700 dark:text-gray-300 font-medium">
                        {skill.name}
                      </span>
                      <div className="flex items-center gap-2">
                        <div className="flex gap-1">
                          {[1, 2, 3].map((level) => (
                            <div
                              key={level}
                              className={`w-2 h-2 rounded-full ${
                                level <=
                                (skill.proficiency === 'advanced'
                                  ? 3
                                  : skill.proficiency === 'intermediate'
                                  ? 2
                                  : 1)
                                  ? proficiencyColors[skill.proficiency]
                                  : 'bg-gray-300 dark:bg-gray-700'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-xs text-gray-500 dark:text-gray-500 capitalize">
                          {skill.proficiency}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Additional Skills Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 p-6 bg-primary-50 dark:bg-primary-900/20 rounded-lg border border-primary-200 dark:border-primary-800"
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            Key Strengths
          </h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700 dark:text-gray-300">
            <div className="flex items-start gap-2">
              <span className="text-primary-600 dark:text-primary-400 mt-1">✓</span>
              <span>Component-based architecture & micro-frontends</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-primary-600 dark:text-primary-400 mt-1">✓</span>
              <span>Real-time communication with WebSocket/Socket.IO</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-primary-600 dark:text-primary-400 mt-1">✓</span>
              <span>Performance optimization & code quality</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-primary-600 dark:text-primary-400 mt-1">✓</span>
              <span>Cross-platform mobile development</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

