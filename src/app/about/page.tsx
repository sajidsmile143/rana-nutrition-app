"use client";

import { Award, GraduationCap, Users, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function AboutPage() {
    return (
        <div className="flex flex-col min-h-screen pb-20">
            {/* Hero */}
            <section className="bg-primary/5 py-20">
                <div className="container px-4 md:px-6 mx-auto text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">About Dr. Rana & HND Academy</h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Bridging the gap between clinical nutrition and professional dietetics education in Pakistan.
                    </p>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="container px-4 md:px-6 mx-auto py-20">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <h2 className="text-3xl font-bold">Our Mission</h2>
                        <p className="text-muted-foreground text-lg leading-relaxed">
                            To provide top-tier clinical nutrition services to patients while simultaneously empowering the next generation of nutritionists through rigorous, practical training. We believe in evidence-based practice and holistic wellness.
                        </p>
                        <div className="grid grid-cols-2 gap-6">
                            <div className="flex flex-col gap-2">
                                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                    <Heart className="h-5 w-5" />
                                </div>
                                <h3 className="font-bold">Patient Care</h3>
                                <p className="text-sm text-muted-foreground">Personalized attention for every individual.</p>
                            </div>
                            <div className="flex flex-col gap-2">
                                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                    <GraduationCap className="h-5 w-5" />
                                </div>
                                <h3 className="font-bold">Education</h3>
                                <p className="text-sm text-muted-foreground">Practical training for real-world success.</p>
                            </div>
                        </div>
                    </motion.div>
                    <div className="h-[400px] rounded-2xl bg-muted/50 border border-border flex items-center justify-center relative overflow-hidden">
                        {/* Placeholder for Doctor Image */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent" />
                        <div className="text-center p-8">
                            <div className="h-32 w-32 rounded-full bg-gray-300 mx-auto mb-4" />
                            <h3 className="text-xl font-bold">Dr. Rana</h3>
                            <p className="text-sm text-muted-foreground">Head Nutritionist & Founder</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats/Values */}
            <section className="bg-primary text-primary-foreground py-20">
                <div className="container px-4 md:px-6 mx-auto">
                    <div className="grid md:grid-cols-3 gap-8 text-center">
                        {[
                            { icon: Users, label: "Happy Patients", value: "5000+" },
                            { icon: Award, label: "Certified Students", value: "1200+" },
                            { icon: GraduationCap, label: "Courses Hosted", value: "25+" },
                        ].map((stat, i) => (
                            <div key={i} className="flex flex-col items-center">
                                <stat.icon className="h-10 w-10 mb-4 opacity-80" />
                                <span className="text-4xl font-bold mb-2">{stat.value}</span>
                                <span className="text-lg opacity-80">{stat.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
