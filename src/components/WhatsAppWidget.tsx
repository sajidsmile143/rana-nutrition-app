"use client";

import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function WhatsAppWidget() {
    const [isOpen, setIsOpen] = useState(true);

    const toggleOpen = () => setIsOpen(!isOpen);

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="bg-white w-[300px] md:w-[350px] rounded-2xl shadow-2xl overflow-hidden border border-gray-100"
                    >
                        {/* Header */}
                        <div className="bg-[#25D366] p-6 text-center text-white relative">
                            <div className="absolute top-4 right-4 cursor-pointer hover:bg-white/20 rounded-full p-1 transition-colors" onClick={toggleOpen}>
                                <X className="h-5 w-5" />
                            </div>
                            <div className="bg-white p-1 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                                <div className="relative w-full h-full rounded-full overflow-hidden">
                                    <Image src="/assets/logo.jpg" alt="Logo" fill className="object-cover" />
                                </div>
                            </div>
                            <h3 className="font-bold text-lg leading-tight">
                                Welcome to CHANS<br />
                                <span className="text-sm font-normal opacity-90">Child Health & Nutrition Solutions</span>
                            </h3>
                        </div>

                        {/* Body */}
                        <div className="p-6 bg-gray-50">
                            <p className="text-sm text-gray-500 mb-4">Support Agent</p>

                            <Link
                                href="https://api.whatsapp.com/send?phone=923049138921&text=Hello%20CHANS!"
                                target="_blank"
                                className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-green-200 transition-all group"
                            >
                                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-gray-200">
                                    <Image src="/assets/logo.jpg" alt="Support" fill className="object-cover" />
                                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-800 group-hover:text-green-600 transition-colors">CHANS Support</h4>
                                    <span className="text-xs text-green-600 font-medium bg-green-50 px-2 py-0.5 rounded-full inline-block mt-1">
                                        ● Online
                                    </span>
                                </div>
                                <Send className="ml-auto h-5 w-5 text-gray-400 group-hover:text-green-500 -rotate-45 transition-colors" />
                            </Link>

                            <div className="mt-6 text-center">
                                <Link
                                    href="https://api.whatsapp.com/send?phone=923049138921&text=Hello%20CHANS!"
                                    target="_blank"
                                    className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white w-full py-3 rounded-full font-bold shadow-lg hover:bg-[#20bd5a] hover:scale-[1.02] transition-all"
                                >
                                    Start Chat <MessageCircle className="h-5 w-5" />
                                </Link>
                            </div>
                        </div>

                        {/* Footer Credit */}
                        <div className="bg-gray-100 py-2 text-center">
                            <p className="text-[10px] text-gray-400">Powered by CHANS</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Toggle Button */}
            {/* Toggle Button */}
            <button
                onClick={toggleOpen}
                className={`transition-all duration-300 shadow-xl hover:scale-105 ${isOpen
                    ? "bg-[#25D366] text-white p-4 rounded-full rotate-90 hover:bg-[#20bd5a]"
                    : "bg-[#25D366] text-white px-6 py-3 rounded-full flex items-center gap-3 hover:bg-[#20bd5a]"
                    }`}
            >
                {isOpen ? (
                    <X className="h-8 w-8" />
                ) : (
                    <>
                        <span className="font-bold text-lg whitespace-nowrap">How can we help you!</span>
                        <div className="relative">
                            <svg
                                viewBox="0 0 24 24"
                                className="h-8 w-8 fill-current"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                            </svg>
                            <span className="absolute -top-1 -right-1 flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                            </span>
                        </div>
                    </>
                )}
            </button>
        </div>
    );
}
