"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Activity, Heart, Scale, Baby, Stethoscope, Utensils } from "lucide-react";

const services = [
    {
        title: "Weight Management (Obesity)",
        description: "Personalized diet plans tailored to your metabolic rate and lifestyle for sustainable weight loss.",
        icon: Scale,
    },
    {
        title: "Diabetes Management (CVD)",
        description: "Specialized nutritional therapy to manage blood sugar levels and prevent complications.",
        icon: Activity,
    },
    {
        title: "Heart Health (Hypertension)",
        description: "Dietary strategies to lower blood pressure and cholesterol for a stronger heart.",
        icon: Heart,
    },
    {
        title: "Child Nutrition",
        description: "Growth monitoring and nutritional plans for children to ensure healthy development.",
        icon: Baby,
    },
    {
        title: "Kidney & Liver Disorders",
        description: "Medical nutrition therapy for renal and hepatic conditions to reduce organ stress.",
        icon: Stethoscope,
    },
    {
        title: "Gut Health & Digestion",
        description: "Solutions for IBS, bloating, and digestive issues through balanced nutrition.",
        icon: Utensils,
    }
];

export default function ServicesPage() {
    return (
        <div className="container mx-auto px-4 md:px-6 py-16">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h1 className="text-4xl font-bold mb-4">Clinical Services</h1>
                <p className="text-muted-foreground text-lg">
                    We use medical nutrition therapy to treat complex health conditions.
                    Our approach is scientific, personalized, and result-oriented.
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {services.map((service, index) => (
                    <div key={index} className="p-8 rounded-2xl border border-border bg-card hover:border-primary/50 transition-colors shadow-sm">
                        <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6">
                            <service.icon className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                        <p className="text-muted-foreground mb-6">
                            {service.description}
                        </p>
                        <Button variant="link" className="p-0 h-auto text-primary">
                            Book Consultation <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </div>
                ))}
            </div>

            <div className="mt-20 p-10 rounded-3xl bg-primary text-primary-foreground text-center relative overflow-hidden">
                <div className="relative z-10 max-w-2xl mx-auto">
                    <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Health?</h2>
                    <p className="text-primary-foreground/80 mb-8 text-lg">
                        Book an online consultation today and get a personalized diet plan delivered to your phone.
                    </p>
                    <Button size="lg" variant="secondary" className="font-bold text-primary bg-white hover:bg-gray-100">
                        Book Appointment Now
                    </Button>
                </div>

                {/* Decorative circles */}
                <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
            </div>
        </div>
    );
}
