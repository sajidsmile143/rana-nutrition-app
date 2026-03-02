"use client";

import { Award, Linkedin, Twitter } from "lucide-react";
import Image from "next/image";

const faculty = [
    {
        name: "Dr. Rana",
        role: "Founder & Chief Nutritionist",
        specialty: "Clinical Dietetics & Public Health",
        bio: "With over 15 years of experience, Dr. Rana pioneered the integrated approach to clinical nutrition in Pakistan.",
        image: "bg-gray-200"
    },
    {
        name: "Dr. Sarah Ahmed",
        role: "Senior Clinical Dietitian",
        specialty: "Diabetes & Metabolic Disorders",
        bio: "Specializes in reversing Type 2 Diabetes through aggressive dietary interventions.",
        image: "bg-gray-200"
    },
    {
        name: "Mr. Ali Hassan",
        role: "Sports Nutritionist",
        specialty: "Performance Nutrition",
        bio: "Works with national athletes to optimize performance and recovery schedules.",
        image: "bg-gray-200"
    },
    {
        name: "Ms. Zainab",
        role: "Pediatric Nutritionist",
        specialty: "Child Growth & Development",
        bio: "Focuses on early childhood nutrition and combating stunting in rural areas.",
        image: "bg-gray-200"
    }
];

export default function FacultyPage() {
    return (
        <div className="flex flex-col min-h-screen pb-20">
            {/* Hero */}
            <section className="bg-primary/5 py-16">
                <div className="container px-4 md:px-6 mx-auto text-center">
                    <h1 className="text-4xl font-bold mb-4">Meet Our Faculty</h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Learned from the best. Our team consists of industry-leading experts and researchers.
                    </p>
                </div>
            </section>

            <section className="container px-4 md:px-6 mx-auto py-16">
                <div className="grid md:grid-cols-2 gap-12">
                    {faculty.map((member, i) => (
                        <div key={i} className="flex flex-col sm:flex-row gap-6 items-start p-6 rounded-2xl border border-border bg-card hover:shadow-lg transition-shadow">
                            <div className={`h-32 w-32 rounded-xl ${member.image} shrink-0`} />
                            <div>
                                <span className="text-primary font-medium text-sm">{member.role}</span>
                                <h3 className="text-2xl font-bold mb-1">{member.name}</h3>
                                <div className="flex items-center gap-2 mb-4 text-sm text-muted-foreground">
                                    <Award className="h-4 w-4" /> {member.specialty}
                                </div>
                                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                                    {member.bio}
                                </p>
                                <div className="flex gap-4">
                                    <Linkedin className="h-5 w-5 text-gray-400 hover:text-primary cursor-pointer" />
                                    <Twitter className="h-5 w-5 text-gray-400 hover:text-primary cursor-pointer" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
