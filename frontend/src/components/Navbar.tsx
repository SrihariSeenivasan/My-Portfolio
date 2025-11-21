import { useState, useEffect } from 'react';
import { FaSun, FaMoon } from 'react-icons/fa';
import { motion } from 'framer-motion';

export const Navbar = () => {
    const [darkMode, setDarkMode] = useState(true);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [darkMode]);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Experience', href: '#experience' },
        { name: 'Projects', href: '#projects' },
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className={`fixed top-0 w-full z-40 px-6 py-4 flex justify-between items-center transition-all duration-300 ${scrolled
                    ? 'backdrop-blur-md bg-white/70 dark:bg-black/70 shadow-lg'
                    : 'bg-transparent'
                }`}
        >
            <a href="#" className="text-2xl font-bold text-naruto-green dark:text-naruto-orange font-mono tracking-tighter">
                &lt;Srihari /&gt;
            </a>

            <div className="flex items-center gap-8">
                <div className="hidden md:flex gap-6">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="relative font-medium hover:text-naruto-green dark:hover:text-naruto-orange transition-colors group"
                        >
                            {link.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-naruto-green dark:bg-naruto-orange transition-all group-hover:w-full"></span>
                        </a>
                    ))}
                </div>

                <button
                    onClick={() => setDarkMode(!darkMode)}
                    className="p-2 rounded-full bg-gray-100 dark:bg-gray-900 hover:scale-110 transition-transform border border-gray-200 dark:border-gray-800"
                    aria-label="Toggle Theme"
                >
                    {darkMode ? <FaSun className="text-naruto-orange text-xl" /> : <FaMoon className="text-naruto-green text-xl" />}
                </button>
            </div>
        </motion.nav>
    );
};
