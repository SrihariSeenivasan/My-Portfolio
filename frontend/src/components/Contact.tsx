import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaLinkedin, FaGithub } from 'react-icons/fa';

export const Contact = () => {
    return (
        <section id="contact" className="py-20 relative overflow-hidden">
            <div className="container mx-auto px-6 text-center relative z-10">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl font-bold mb-12"
                >
                    Let's <span className="text-naruto-green dark:text-naruto-orange">Connect</span>
                </motion.h2>

                <div className="flex flex-col md:flex-row justify-center gap-8 mb-12">
                    <ContactItem
                        icon={<FaEnvelope />}
                        label="Email"
                        value="askseenu4693@gmail.com"
                        href="mailto:askseenu4693@gmail.com"
                    />
                    <ContactItem
                        icon={<FaPhone />}
                        label="Phone"
                        value="+91 8220135569"
                        href="tel:+918220135569"
                    />
                    <ContactItem
                        icon={<FaLinkedin />}
                        label="LinkedIn"
                        value="sri-hari200310"
                        href="https://linkedin.com/in/sri-hari200310"
                    />
                    <ContactItem
                        icon={<FaGithub />}
                        label="GitHub"
                        value="SrihariSeenivasan"
                        href="https://github.com/SrihariSeenivasan"
                    />
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="p-8 max-w-2xl mx-auto bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800"
                >
                    <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                        I'm currently available for freelance work and full-time opportunities.
                        If you have a project that needs some AI-augmented magic, let's talk!
                    </p>
                    <a
                        href="mailto:askseenu4693@gmail.com"
                        className="inline-block px-8 py-4 rounded-full bg-gradient-to-r from-naruto-green to-emerald-600 dark:from-naruto-orange dark:to-red-600 text-white font-bold text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all"
                    >
                        Say Hello
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

const ContactItem = ({ icon, label, value, href }: { icon: any, label: string, value: string, href: string }) => (
    <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ y: -5 }}
        className="flex flex-col items-center p-6 bg-white dark:bg-gray-900 rounded-xl shadow-md border border-gray-100 dark:border-gray-800 min-w-[200px] hover:border-naruto-green dark:hover:border-naruto-orange transition-colors"
    >
        <div className="text-3xl text-naruto-green dark:text-naruto-orange mb-4">
            {icon}
        </div>
        <div className="font-medium text-gray-900 dark:text-white mb-1">{label}</div>
        <div className="text-sm text-gray-500 dark:text-gray-400">{value}</div>
    </motion.a>
);
