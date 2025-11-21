import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const CustomCursor = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
        const updateMousePosition = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };

        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (
                target.tagName === 'A' ||
                target.tagName === 'BUTTON' ||
                target.closest('a') ||
                target.closest('button') ||
                target.classList.contains('hover-trigger')
            ) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        window.addEventListener('mousemove', updateMousePosition);
        window.addEventListener('mouseover', handleMouseOver);

        return () => {
            window.removeEventListener('mousemove', updateMousePosition);
            window.removeEventListener('mouseover', handleMouseOver);
        };
    }, []);

    return (
        <motion.div
            className="fixed top-0 left-0 pointer-events-none z-[9999]"
            animate={{
                x: mousePosition.x - (isHovering ? 24 : 16),
                y: mousePosition.y - (isHovering ? 24 : 16),
            }}
            transition={{
                type: "spring",
                stiffness: 300,
                damping: 20,
                mass: 0.5
            }}
        >
            <div className={`relative flex items-center justify-center transition-all duration-300 ${isHovering ? 'w-12 h-12' : 'w-8 h-8'}`}>
                {/* Rasengan Effect */}
                {/* Core */}
                <div className="absolute w-full h-full bg-naruto-green dark:bg-naruto-orange rounded-full opacity-40 blur-md transition-colors duration-300"></div>
                <div className="absolute w-3/4 h-3/4 bg-naruto-green dark:bg-naruto-orange rounded-full opacity-80 blur-sm animate-pulse transition-colors duration-300"></div>
                <div className="absolute w-1/2 h-1/2 bg-white rounded-full opacity-90 blur-[1px]"></div>

                {/* Swirls */}
                <div className="absolute w-full h-full border-2 border-naruto-green dark:border-naruto-orange rounded-full border-t-transparent border-l-transparent animate-spin transition-colors duration-300"></div>
                <div className="absolute w-[140%] h-[140%] border-2 border-naruto-green/30 dark:border-naruto-orange/30 rounded-full border-b-transparent border-r-transparent animate-spin-slow transition-colors duration-300"></div>
            </div>
        </motion.div>
    );
};
