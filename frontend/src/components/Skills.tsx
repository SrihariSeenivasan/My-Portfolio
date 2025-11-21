import { motion } from 'framer-motion';

const skills = [
    { category: "Frontend", items: ["React JS", "Next JS", "JavaScript", "Tailwind CSS", "Bootstrap"] },
    { category: "Backend", items: ["Node JS", "Python (Django)", "API Development"] },
    { category: "Mobile", items: ["Flutter (Dart)"] },
    { category: "Cloud & DB", items: ["AWS", "PostgreSQL", "MongoDB", "Firebase"] },
    { category: "Design", items: ["Figma", "UI/UX", "Photoshop", "Illustrator"] },
    { category: "AI Tools", items: ["ChatGPT", "Google Anti-Gravity", "GitHub Copilot", "Claude"] },
];

export const Skills = () => {
    return (
        <section id="skills" className="py-20 relative">
            <div className="container mx-auto px-6 relative z-10">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl font-bold text-center mb-16"
                >
                    Core <span className="text-naruto-green dark:text-naruto-orange">Skills</span>
                </motion.h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {skills.map((skill, index) => (
                        <SkillCard key={index} skill={skill} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

const SkillCard = ({ skill, index }: { skill: { category: string, items: string[] }, index: number }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -10, scale: 1.02 }}
            className="bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 hover:border-naruto-green dark:hover:border-naruto-orange transition-all group"
        >
            <h3 className="text-xl font-bold mb-6 group-hover:text-naruto-green dark:group-hover:text-naruto-orange transition-colors">
                {skill.category}
            </h3>
            <div className="flex flex-wrap gap-3">
                {skill.items.map((item) => (
                    <span
                        key={item}
                        className="px-4 py-2 rounded-lg text-sm font-medium bg-white dark:bg-black shadow-sm border border-gray-100 dark:border-gray-800 text-gray-700 dark:text-gray-300 hover:bg-naruto-green hover:text-white dark:hover:bg-naruto-orange dark:hover:text-black transition-colors cursor-default"
                    >
                        {item}
                    </span>
                ))}
            </div>
        </motion.div>
    );
};
