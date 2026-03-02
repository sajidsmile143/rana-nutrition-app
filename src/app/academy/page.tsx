"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check, Clock, GraduationCap, Star } from "lucide-react";
import { motion } from "framer-motion";

const courses = [
    {
        id: 1,
        title: "Clinical Nutrition Internship",
        duration: "3 Months",
        level: "Student",
        price: "PKR 15,000",
        rating: 4.9,
        students: 120,
        image: "bg-green-100", // Placeholder color
        tags: ["Internship", "Hospital Based"]
    },
    {
        id: 2,
        title: "Advanced Dietetics Certification",
        duration: "6 Months",
        level: "Professional",
        price: "PKR 25,000",
        rating: 5.0,
        students: 85,
        image: "bg-blue-100",
        tags: ["Certification", "Online"]
    },
    {
        id: 3,
        title: "Weight Management Masterclass",
        duration: "1 Month",
        level: "Beginner",
        price: "PKR 5,000",
        rating: 4.7,
        students: 300,
        image: "bg-orange-100",
        tags: ["Short Course", "Self-Paced"]
    },
    {
        id: 4,
        title: "Pediatric Nutrition Specialization",
        duration: "3 Months",
        level: "Professional",
        price: "PKR 18,000",
        rating: 4.8,
        students: 60,
        image: "bg-purple-100",
        tags: ["Specialization", "Live Classes"]
    }
];

const memberships = [
    {
        name: "Student",
        price: "3,000",
        features: ["Membership Panel Access", "E-Library Access", "Webinar Access", "Nutri Search Database"],
        notIncluded: ["Leadership Chances", "Job Updates", "Clinic Franchise"]
    },
    {
        name: "Professional",
        price: "5,000",
        features: ["Membership Panel Access", "E-Library Access", "Webinar Access", "Nutri Search Database", "Leadership Chances"],
        notIncluded: ["Clinic Franchise", "Social Media Forecasting"],
        popular: true
    },
    {
        name: "Date Corporate",
        price: "12,000",
        features: ["Membership Panel Access", "E-Library Access", "Webinar Access", "Nutri Search Database", "Leadership Chances", "Clinic Franchise", "Social Media Forecasting"],
        notIncluded: []
    }
];

export default function AcademyPage() {
    const [filter, setFilter] = useState("All");

    return (
        <div className="flex flex-col min-h-screen pb-20">
            {/* Header */}
            <section className="bg-primary/5 py-16 md:py-24">
                <div className="container px-4 md:px-6 mx-auto text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">NutriAcademy</h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Empowering the next generation of nutrition leaders through evidence-based education and clinical practice.
                    </p>
                </div>
            </section>

            {/* Courses Section */}
            <section className="container px-4 md:px-6 mx-auto py-16">
                <div className="flex flex-col md:flex-row justify-between items-center mb-10">
                    <h2 className="text-3xl font-bold">Available Programs</h2>
                    <div className="flex gap-2 mt-4 md:mt-0">
                        {["All", "Student", "Professional"].map((f) => (
                            <Button
                                key={f}
                                variant={filter === f ? "default" : "outline"}
                                onClick={() => setFilter(f)}
                                className="rounded-full"
                            >
                                {f}
                            </Button>
                        ))}
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {courses.filter(c => filter === "All" || c.level === filter).map((course, i) => (
                        <motion.div
                            key={course.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className="group rounded-2xl overflow-hidden border border-border bg-card hover:shadow-xl transition-all duration-300 flex flex-col"
                        >
                            <div className={`h-48 ${course.image} relative flex items-center justify-center`}>
                                <GraduationCap className="h-16 w-16 text-primary/20" />
                                <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                                    {course.level}
                                </div>
                            </div>
                            <div className="p-6 flex-1 flex flex-col">
                                <div className="flex gap-2 mb-3">
                                    {course.tags.map(tag => (
                                        <span key={tag} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-md font-medium">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{course.title}</h3>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                                    <div className="flex items-center gap-1">
                                        <Clock className="h-4 w-4" /> {course.duration}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" /> {course.rating}
                                    </div>
                                </div>
                                <div className="mt-auto flex items-center justify-between pt-4 border-t border-border/50">
                                    <span className="text-xl font-bold text-primary">{course.price}</span>
                                    <Button>Enroll Now</Button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Membership Section */}
            <section className="bg-muted/30 py-20">
                <div className="container px-4 md:px-6 mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold mb-4">Membership Plans</h2>
                        <p className="text-muted-foreground">Join our professional network and get access to exclusive resources.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {memberships.map((plan, i) => (
                            <motion.div
                                key={plan.name}
                                whileHover={{ y: -5 }}
                                className={`relative rounded-2xl p-8 bg-card border ${plan.popular ? 'border-primary ring-2 ring-primary/20 shadow-xl' : 'border-border'} flex flex-col`}
                            >
                                {plan.popular && (
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground text-xs font-bold px-4 py-1 rounded-full shadow-lg">
                                        MOST POPULAR
                                    </div>
                                )}
                                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                                <div className="flex items-baseline gap-1 mb-6">
                                    <span className="text-3xl font-bold">PKR {plan.price}</span>
                                    <span className="text-sm text-muted-foreground">/ year</span>
                                </div>

                                <ul className="space-y-4 mb-8 flex-1">
                                    {plan.features.map((feature) => (
                                        <li key={feature} className="flex items-center gap-3 text-sm">
                                            <div className="h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                                                <Check className="h-3 w-3 text-primary" />
                                            </div>
                                            {feature}
                                        </li>
                                    ))}
                                    {plan.notIncluded.map((feature) => (
                                        <li key={feature} className="flex items-center gap-3 text-sm text-muted-foreground/50 line-through">
                                            <div className="h-5 w-5 rounded-full bg-muted flex items-center justify-center shrink-0">
                                                <span className="h-[2px] w-3 bg-muted-foreground/50 rotate-45" />
                                            </div>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                                <Button variant={plan.popular ? "default" : "outline"} className="w-full">
                                    Choose {plan.name}
                                </Button>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
