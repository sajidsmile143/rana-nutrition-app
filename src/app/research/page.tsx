"use client";

import { FileText, Microscope, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const papers = [
    {
        title: "Impact of Intermittent Fasting on Insulin Resistance in South Asian Population",
        journal: "Journal of Clinical Nutrition",
        date: "Jan 2024",
        excerpt: "A comprehensive study involving 500 patients aimed at understanding the metabolic shifts during Ramadan and intermittent fasting protocols."
    },
    {
        title: "Micronutrient Deficiencies in School-Going Children",
        journal: "Pediatric Health Review",
        date: "Nov 2023",
        excerpt: "Analyzing the prevalence of Iron and Vitamin D deficiencies in urban vs rural school children in Lahore."
    },
    {
        title: "Dietary Interventions for Fatty Liver Disease (NAFLD)",
        journal: "Hepatology Today",
        date: "Aug 2023",
        excerpt: "Evaluating the efficacy of a Mediterranean-style low-carb diet in reversing Grade 1 and 2 Fatty Liver."
    }
];

export default function ResearchPage() {
    return (
        <div className="flex flex-col min-h-screen pb-20">
            {/* Hero */}
            <section className="bg-primary/5 py-16">
                <div className="container px-4 md:px-6 mx-auto text-center">
                    <h1 className="text-4xl font-bold mb-4">Research & Publications</h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Advancing the field of nutrition through rigorous scientific inquiry and clinical studies.
                    </p>
                </div>
            </section>

            <section className="container px-4 md:px-6 mx-auto py-16">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {papers.map((paper, i) => (
                        <div key={i} className="flex flex-col p-8 rounded-2xl border border-border bg-card hover:border-primary/50 transition-colors shadow-sm">
                            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6">
                                <FileText className="h-6 w-6" />
                            </div>
                            <span className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">
                                {paper.journal} • {paper.date}
                            </span>
                            <h3 className="text-xl font-bold mb-3">{paper.title}</h3>
                            <p className="text-muted-foreground mb-6 flex-1">
                                {paper.excerpt}
                            </p>
                            <Button variant="outline" className="w-full">
                                Read Full Paper <Share2 className="ml-2 h-4 w-4" />
                            </Button>
                        </div>
                    ))}
                </div>

                {/* Ongoing Research */}
                <div className="mt-20 bg-muted/30 rounded-3xl p-8 md:p-12 border border-border">
                    <div className="flex items-start gap-6">
                        <div className="h-16 w-16 rounded-full bg-primary flex items-center justify-center text-primary-foreground shrink-0 hidden md:flex">
                            <Microscope className="h-8 w-8" />
                        </div>
                        <div>
                            <h2 className="text-3xl font-bold mb-4">Ongoing Clinical Trials</h2>
                            <p className="text-muted-foreground mb-6 text-lg">
                                We are currently recruiting participants for a study on <strong>"Gut Microbiome and Mental Health"</strong>.
                                If you are interested in participating, please contact our research wing.
                            </p>
                            <Button>Contact Research Team</Button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
