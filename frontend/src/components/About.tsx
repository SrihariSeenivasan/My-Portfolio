import { motion } from 'framer-motion';

export const About = () => {
    return (
        <section id="about" className="py-20 bg-white dark:bg-naruto-black relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl font-bold text-center mb-12"
                >
                    About <span className="text-naruto-green dark:text-naruto-orange">Me</span>
                </motion.h2>

                <div className="max-w-4xl mx-auto text-lg text-gray-700 dark:text-gray-300 leading-relaxed space-y-6">
                    <motion.p
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        I’m <span className="font-bold text-black dark:text-white">Srihari Seenivasan</span>, a multidisciplinary <span className="text-naruto-green dark:text-naruto-orange font-semibold">AI-Augmented Developer</span>, Full-Stack Developer, GenAI Engineer, UI/UX Designer, and Flutter Mobile App Developer with hands-on experience building scalable, production-ready applications across HRMS, EdTech, Real Estate, E-commerce, Aviation, and multiple SaaS solutions.
                    </motion.p>

                    <motion.p
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                    >
                        I combine strong development skills with modern AI tools like <span className="font-semibold">ChatGPT, GitHub Copilot, Google Anti-Gravity, Claude</span>, and other AI systems to accelerate development, improve logic, enhance UI quality, and deliver solutions faster with higher efficiency. My strength lies in blending creativity, engineering, and AI-powered workflows to build reliable, user-centric digital products.
                    </motion.p>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.6 }}
                        className="p-6 bg-gray-50 dark:bg-gray-900 rounded-xl border-l-4 border-naruto-green dark:border-naruto-orange shadow-md"
                    >
                        Currently, I work as a <span className="font-bold">Full Stack Developer at The Bot Digital Solution</span> (since April 2025), where I build full-stack platforms, dashboards, automation tools, and high-performance landing pages for multiple brands and enterprise clients.
                    </motion.p>
                </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-20 left-[-100px] w-64 h-64 bg-naruto-green/5 dark:bg-naruto-orange/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-[-100px] w-64 h-64 bg-blue-500/5 rounded-full blur-3xl"></div>
        </section>
    );
};
