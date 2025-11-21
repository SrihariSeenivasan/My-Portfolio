import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaWhatsapp, FaLinkedin, FaEnvelope, FaTimes } from 'react-icons/fa';

interface ProjectRequestModalProps {
    isOpen: boolean;
    onClose: () => void;
    projectTitle: string;
}

export const ProjectRequestModal = ({ isOpen, onClose, projectTitle }: ProjectRequestModalProps) => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        message: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const generateMessage = () => {
        return `*Project Demo Request*\n\n*Project:* ${projectTitle}\n*Name:* ${formData.name}\n*Email:* ${formData.email}\n*Phone:* ${formData.phone || 'N/A'}\n*Message:* ${formData.message || 'I am interested in a demo of this project.'}`;
    };

    const handleSend = (platform: 'whatsapp' | 'email' | 'linkedin') => {
        if (!formData.name || !formData.email) {
            alert('Please fill in your Name and Email.');
            return;
        }

        const message = generateMessage();
        const encodedMessage = encodeURIComponent(message);

        if (platform === 'whatsapp') {
            // Replace with your actual WhatsApp number
            window.open(`https://wa.me/918220135569?text=${encodedMessage}`, '_blank');
        } else if (platform === 'email') {
            // Replace with your actual Email
            const subject = encodeURIComponent(`Demo Request: ${projectTitle}`);
            window.open(`mailto:askseenu4693@gmail.com?subject=${subject}&body=${encodedMessage}`, '_blank');
        } else if (platform === 'linkedin') {
            window.open('https://www.linkedin.com/in/sri-hari200310', '_blank');
        }

        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden border border-gray-200 dark:border-gray-800"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                                Request Demo: <span className="text-naruto-green dark:text-naruto-orange">{projectTitle}</span>
                            </h3>
                            <button onClick={onClose} className="text-gray-500 hover:text-red-500 transition-colors">
                                <FaTimes size={20} />
                            </button>
                        </div>

                        <div className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Name *</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-naruto-green dark:focus:ring-naruto-orange outline-none transition-all"
                                    placeholder="John Doe"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email *</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-naruto-green dark:focus:ring-naruto-orange outline-none transition-all"
                                    placeholder="john@example.com"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Contact Number (Optional)</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-naruto-green dark:focus:ring-naruto-orange outline-none transition-all"
                                    placeholder="+1 234 567 890"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Message (Optional)</label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows={3}
                                    className="w-full px-4 py-2 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-naruto-green dark:focus:ring-naruto-orange outline-none transition-all"
                                    placeholder="Any specific requirements?"
                                />
                            </div>

                            <div className="pt-4">
                                <p className="text-sm text-center text-gray-500 dark:text-gray-400 mb-3">Send Request via:</p>
                                <div className="grid grid-cols-3 gap-3">
                                    <button
                                        onClick={() => handleSend('email')}
                                        className="flex flex-col items-center justify-center p-3 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors"
                                    >
                                        <FaEnvelope size={24} className="mb-1" />
                                        <span className="text-xs font-medium">Email</span>
                                    </button>

                                    <button
                                        onClick={() => handleSend('linkedin')}
                                        className="flex flex-col items-center justify-center p-3 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors"
                                    >
                                        <FaLinkedin size={24} className="mb-1" />
                                        <span className="text-xs font-medium">LinkedIn</span>
                                    </button>

                                    <button
                                        onClick={() => handleSend('whatsapp')}
                                        className="flex flex-col items-center justify-center p-3 rounded-xl bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 hover:bg-green-100 dark:hover:bg-green-900/40 transition-colors"
                                    >
                                        <FaWhatsapp size={24} className="mb-1" />
                                        <span className="text-xs font-medium">WhatsApp</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
