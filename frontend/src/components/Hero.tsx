import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

export const Hero = () => {
    const [text, setText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [loopNum, setLoopNum] = useState(0);
    const [typingSpeed, setTypingSpeed] = useState(150);

    const roles = [
        "Vibe Code",
        "Full Stack Developer",
        "AI-Augmented Full-Stack Developer",
        "UI/UX Designer",
        "Flutter Mobile App Developer"
    ];

    useEffect(() => {
        const handleTyping = () => {
            const i = loopNum % roles.length;
            const fullText = roles[i];

            setText(isDeleting
                ? fullText.substring(0, text.length - 1)
                : fullText.substring(0, text.length + 1)
            );

            setTypingSpeed(isDeleting ? 30 : 150);

            if (!isDeleting && text === fullText) {
                setTimeout(() => setIsDeleting(true), 2000);
            } else if (isDeleting && text === '') {
                setIsDeleting(false);
                setLoopNum(loopNum + 1);
            }
        };

        const timer = setTimeout(handleTyping, typingSpeed);
        return () => clearTimeout(timer);
    }, [text, isDeleting, loopNum, typingSpeed, roles]);

    return (
        <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
            {/* Background Animated Gradient */}
            <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-naruto-green/10 dark:bg-naruto-orange/10 blur-[100px] animate-pulse"></div>
            <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-blue-500/10 blur-[100px] animate-pulse delay-1000"></div>

            <div className="container mx-auto px-6 z-10 grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -100 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="inline-block px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-800 mb-4 text-sm font-medium border border-gray-200 dark:border-gray-700"
                    >
                        👋 Welcome to my portfolio
                    </motion.div>

                    <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                        I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-naruto-green to-emerald-600 dark:from-naruto-orange dark:to-red-500">Srihari</span>
                    </h1>

                    <h2 className="text-2xl md:text-3xl font-light mb-6 text-gray-700 dark:text-gray-300 min-h-[80px] md:min-h-[50px]">
                        <span className="font-bold text-gray-900 dark:text-white">{text}</span>
                        <span className="animate-pulse text-naruto-green dark:text-naruto-orange">|</span>
                    </h2>

                    <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-lg leading-relaxed">
                        Specializing in React, Next.js, Node.js, and Flutter. I combine modern tech stacks with advanced AI tools to build high-performance, scalable applications.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="/Srihari_Seenivasan_Resume.html"
                            target="_blank"
                            className="px-6 py-3 rounded-full bg-naruto-green dark:bg-naruto-orange text-white font-bold shadow-lg hover:shadow-xl flex items-center gap-2 transition-all"
                        >
                            <span>📄</span> Download Resume
                        </motion.a>
                        <SocialButton href="https://github.com/SrihariSeenivasan" icon={<FaGithub />} label="GitHub" />
                        <SocialButton href="https://linkedin.com/in/sri-hari200310" icon={<FaLinkedin />} label="LinkedIn" />
                        <SocialButton href="mailto:askseenu4693@gmail.com" icon={<FaEnvelope />} label="Email" />
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="relative hidden md:block"
                >
                    <div className="relative w-full aspect-square max-w-md mx-auto flex items-center justify-center">
                        {/* Glow Effect */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-naruto-green to-blue-500 dark:from-naruto-orange dark:to-purple-600 rounded-full opacity-20 blur-3xl animate-pulse"></div>

                        {/* Profile Image */}
                        <div className="relative w-80 h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-white dark:border-gray-800 shadow-2xl">
                            <img
                                src="/profile.png"
                                alt="Srihari Seenivasan"
                                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                            />
                        </div>

                        {/* Floating Badges */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -right-4 top-20 p-4 rounded-xl bg-white dark:bg-gray-800 shadow-xl border border-gray-100 dark:border-gray-700"
                        >
                            <span className="text-2xl">🚀</span>
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, 10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            className="absolute -left-4 bottom-20 p-4 rounded-xl bg-white dark:bg-gray-800 shadow-xl border border-gray-100 dark:border-gray-700"
                        >
                            <span className="text-2xl">🤖</span>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

const SocialButton = ({ href, icon, label }: { href: string, icon: React.ReactNode, label: string }) => (
    <motion.a
        whileHover={{ scale: 1.1, y: -5 }}
        whileTap={{ scale: 0.95 }}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="p-4 rounded-full bg-white dark:bg-gray-900 shadow-lg hover:shadow-xl border border-gray-100 dark:border-gray-800 text-2xl text-gray-700 dark:text-gray-300 hover:text-naruto-green dark:hover:text-naruto-orange transition-colors"
        aria-label={label}
    >
        {icon}
    </motion.a>
);
