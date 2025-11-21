import { motion } from 'framer-motion';

const experiences = [
    {
        company: "The Bot Digital Solution",
        role: "Full Stack Developer",
        period: "April 2025 – Present",
        description: [
            "Working on full-stack applications using React, Next.js, Node.js, and AWS",
            "Designed & developed HRMS modules, landing pages, dashboards, and custom tools",
            "Applied GenAI tools to speed up development and improve UI/UX consistency"
        ]
    },
    {
        company: "Digi Sailor (Internship)",
        role: "Flutter Mobile App Developer",
        period: "June 2023 – July 2023",
        description: [
            "Built reusable custom widget libraries",
            "Integrated Firebase backend",
            "Created login & verification screens",
            "Implemented user data management and documentation"
        ]
    },
    {
        company: "Zenanvibe (Internship)",
        role: "Flutter Mobile Developer",
        period: "July 2023 – August 2023",
        description: [
            "Built Time Zone App using real-time API",
            "Designed UI for multiple screens",
            "Integrated API to fetch worldwide times",
            "Ensured smooth performance & device compatibility"
        ]
    }
];

export const Experience = () => {
    return (
        <section id="experience" className="py-20 bg-gray-50 dark:bg-black/30">
            <div className="container mx-auto px-6">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl font-bold text-center mb-16"
                >
                    Work <span className="text-naruto-green dark:text-naruto-orange">Experience</span>
                </motion.h2>

                <div className="max-w-4xl mx-auto relative">
                    {/* Timeline Line */}
                    <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-gray-200 dark:bg-gray-800"></div>

                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className={`relative flex flex-col md:flex-row gap-8 mb-12 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''
                                }`}
                        >
                            {/* Timeline Dot */}
                            <div className="absolute left-[-5px] md:left-1/2 transform md:-translate-x-1/2 w-3 h-3 rounded-full bg-naruto-green dark:bg-naruto-orange z-10 mt-2 ring-4 ring-white dark:ring-black"></div>

                            <div className="md:w-1/2"></div>

                            <div className="md:w-1/2 pl-8 md:pl-0 md:px-8">
                                <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 hover:shadow-xl transition-shadow">
                                    <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-naruto-green/10 dark:bg-naruto-orange/10 text-naruto-green dark:text-naruto-orange mb-3">
                                        {exp.period}
                                    </span>
                                    <h3 className="text-xl font-bold mb-1">{exp.role}</h3>
                                    <h4 className="text-lg text-gray-600 dark:text-gray-400 mb-4">{exp.company}</h4>
                                    <ul className="space-y-2">
                                        {exp.description.map((item, i) => (
                                            <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-naruto-green dark:bg-naruto-orange flex-shrink-0"></span>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
