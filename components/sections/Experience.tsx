'use client';

import { motion } from 'framer-motion';
import { experiences } from '@/data/experience';
import { calculateDuration } from '@/lib/utils';
import { Calendar, MapPin, Briefcase } from 'lucide-react';

export default function Experience() {
  return (
    <section
      id="experience"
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
              03.
            </span>
            <span>Work Experience</span>
            <span className="flex-1 h-px bg-gray-300 dark:bg-gray-700"></span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl">
            My professional journey and the impact I&apos;ve made at each role.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-300 dark:bg-gray-700 transform md:-translate-x-1/2"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const duration = calculateDuration(exp.startDate, exp.endDate);
              const startDate = new Date(exp.startDate).toLocaleDateString('en-US', {
                month: 'short',
                year: 'numeric',
              });
              const endDate = exp.endDate
                ? new Date(exp.endDate).toLocaleDateString('en-US', {
                    month: 'short',
                    year: 'numeric',
                  })
                : 'Present';

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex items-start gap-6 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-primary-600 dark:bg-primary-400 rounded-full border-4 border-white dark:border-[#112240] transform md:-translate-x-1/2 z-10"></div>

                  {/* Content card */}
                  <div
                    className={`flex-1 ml-12 md:ml-0 ${
                      index % 2 === 0
                        ? 'md:mr-auto md:pr-12 md:w-[45%]'
                        : 'md:ml-auto md:pl-12 md:w-[45%]'
                    }`}
                  >
                    <div className="bg-white dark:bg-[#0a192f] p-6 rounded-lg border border-gray-200 dark:border-gray-800 hover:border-primary-500 dark:hover:border-primary-500 transition-all shadow-sm hover:shadow-lg">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
                            {exp.role}
                          </h3>
                          <div className="flex items-center gap-2 text-primary-600 dark:text-primary-400 font-medium">
                            <Briefcase className="w-4 h-4" />
                            {exp.company}
                          </div>
                        </div>
                        <div className="flex flex-col items-start sm:items-end gap-2 text-sm text-gray-600 dark:text-gray-400">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            <span>
                              {startDate} - {endDate}
                            </span>
                          </div>
                          <div className="text-xs text-gray-500 dark:text-gray-500">
                            {duration}
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            <span>{exp.location}</span>
                          </div>
                        </div>
                      </div>

                      <ul className="space-y-2 mb-4">
                        {exp.description.map((item, idx) => (
                          <li
                            key={idx}
                            className="text-gray-700 dark:text-gray-300 text-sm flex items-start gap-2"
                          >
                            <span className="text-primary-600 dark:text-primary-400 mt-1.5 flex-shrink-0">
                              ▹
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-2 mt-4">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 text-xs font-mono bg-gray-100 dark:bg-[#112240] text-gray-700 dark:text-gray-300 rounded-full border border-gray-200 dark:border-gray-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

