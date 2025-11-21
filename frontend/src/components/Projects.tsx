import { useState } from 'react';
import { motion } from 'framer-motion';
import { ProjectRequestModal } from './ProjectRequestModal';

const projects = [
    {
        title: "HRMS System",
        category: "Full Stack SaaS",
        description: "Complete workflow automation including attendance (Geo-tag), leave management, payroll components, and superadmin SaaS architecture.",
        tech: ["Node.js", "Next.js", "PostgreSQL", "AWS", "Tailwind CSS"],
        gradient: "from-blue-500 to-purple-600",
        image: "/hrms.png"
    },
    {
        title: "Academy Website",
        category: "EdTech Platform",
        description: "Dynamic course pages, admin panel for course management, student registration, and tracking system.",
        tech: ["React.js", "PostgreSQL", "Tailwind CSS", "AWS", "Python"],
        gradient: "from-emerald-500 to-teal-600",
        image: "/academy.png"
    },
    {
        title: "Plot Booking Website",
        category: "Real Estate",
        description: "Integrated projects listing, plot availability map, booking workflow, and customer dashboard.",
        tech: ["React.js", "PostgreSQL", "Tailwind CSS", "AWS", "Python"],
        gradient: "from-orange-500 to-red-600",
        image: "/plot.png"
    },
    {
        title: "Gold Trading Platform",
        category: "FinTech",
        description: "Real-time gold price API, live price calculator, secure buying/selling workflow, and payment integration.",
        tech: ["React.js", "PostgreSQL", "Tailwind CSS", "AWS", "Python"],
        gradient: "from-yellow-400 to-orange-500",
        image: "/gold.png"
    }
];

const landingPages = ["Sameto", "Madhuri Ruia", "Uyiri", "HD Associates", "Green Heap Foods"];

export const Projects = () => {
    const [selectedProject, setSelectedProject] = useState<string | null>(null);

    return (
        <section id="projects" className="py-20">
            <div className="container mx-auto px-6">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl font-bold text-center mb-16"
                >
                    Featured <span className="text-naruto-green dark:text-naruto-orange">Projects</span>
                </motion.h2>

                <div className="grid md:grid-cols-2 gap-8 mb-20">
                    {projects.map((project, index) => (
                        <ProjectCard
                            key={index}
                            project={project}
                            index={index}
                            onClick={() => setSelectedProject(project.title)}
                        />
                    ))}
                </div>

                <div className="text-center">
                    <h3 className="text-2xl font-bold mb-8">Landing Pages & Frontend Work</h3>
                    <div className="flex flex-wrap justify-center gap-4">
                        {landingPages.map((page, index) => (
                            <motion.span
                                key={index}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="px-6 py-3 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 font-medium"
                            >
                                {page}
                            </motion.span>
                        ))}
                    </div>
                </div>
            </div>

            <ProjectRequestModal
                isOpen={!!selectedProject}
                onClose={() => setSelectedProject(null)}
                projectTitle={selectedProject || ''}
            />
        </section>
    );
};

const ProjectCard = ({ project, index, onClick }: { project: any, index: number, onClick: () => void }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -10 }}
            onClick={onClick}
            className="group relative overflow-hidden rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-xl cursor-pointer"
        >
            <div className="h-48 relative overflow-hidden">
                <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>

                {/* Overlay Hint */}
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="px-6 py-2 rounded-full bg-white/20 backdrop-blur-md text-white font-bold border border-white/30">
                        Request Demo
                    </span>
                </div>
            </div>

            <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold group-hover:text-naruto-green dark:group-hover:text-naruto-orange transition-colors">
                        {project.title}
                    </h3>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
                        {project.category}
                    </span>
                </div>

                <p className="text-gray-600 dark:text-gray-400 mb-6 line-clamp-3">
                    {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                    {project.tech.map((t: string) => (
                        <span key={t} className="text-xs font-medium px-2 py-1 rounded bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-500 border border-gray-100 dark:border-gray-700">
                            {t}
                        </span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};
