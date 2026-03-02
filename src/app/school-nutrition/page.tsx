"use client";


import { motion } from "framer-motion";
import {
    ArrowRight,
    CheckCircle2,
    Play,
    Shield,
    Lock,
    FileText,
    Users,
    TrendingUp,
    Activity,
    Smartphone,
    School
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

export default function SchoolNutritionPage() {
    return (
        <div className="flex flex-col min-h-screen bg-white">
            {/* Hero Section */}
            <section className="relative py-20 overflow-hidden">
                <div className="container px-4 md:px-6 mx-auto">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={staggerContainer}
                            className="space-y-8"
                        >
                            <motion.h1
                                variants={fadeIn}
                                className="text-4xl md:text-6xl font-bold tracking-tight text-gray-900 leading-tight"
                            >
                                Grow Your Students. <br />
                                <span className="text-secondary italic font-serif">Grow Your School.</span>
                            </motion.h1>

                            <motion.p
                                variants={fadeIn}
                                className="text-lg text-gray-600 max-w-lg"
                            >
                                A modern school health intelligence and growth-driving platform for schools that keeps students healthy, parents happy, and reputation soaring from the very first grade.
                            </motion.p>

                            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4">
                                <Link href="#contact">
                                    <Button size="lg" className="rounded-full bg-amber-400 hover:bg-amber-500 text-black font-semibold px-8">
                                        Schedule School Consultation <ArrowRight className="ml-2 h-4 w-4" />
                                    </Button>
                                </Link>
                                <Link href="#how-it-works">
                                    <Button variant="outline" size="lg" className="rounded-full px-8">
                                        See How It Works
                                    </Button>
                                </Link>
                            </motion.div>

                            <motion.div variants={fadeIn} className="flex gap-8 pt-4 border-t border-gray-100">
                                <div>
                                    <h3 className="text-2xl font-bold">5+</h3>
                                    <p className="text-sm text-gray-500">Partner Schools</p>
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold">50+</h3>
                                    <p className="text-sm text-gray-500">Students Screened</p>
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold">95%</h3>
                                    <p className="text-sm text-gray-500">Parent Satisfaction</p>
                                </div>
                            </motion.div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="relative"
                        >
                            {/* Placeholder for Hero Image */}
                            <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-gray-100 aspect-video md:aspect-[4/3]">
                                {/* Simulated Image Content */}
                                <div className="absolute inset-0 bg-gray-200 flex items-center justify-center text-gray-400">
                                    [School Students & Teacher Image]
                                </div>
                                {/* Floating Badge */}
                                <div className="absolute top-6 right-6 bg-white p-3 rounded-xl shadow-lg flex items-center gap-3">
                                    <div className="h-10 w-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                                        <Activity className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500">Health Score</p>
                                        <p className="font-bold text-green-600">9.8/10</p>
                                    </div>
                                </div>
                                {/* Floating Badge 2 */}
                                <div className="absolute bottom-6 left-6 bg-white p-3 rounded-xl shadow-lg flex items-center gap-3">
                                    <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                                        <TrendingUp className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500">Growth Tracking</p>
                                        <p className="font-bold text-gray-900">Active</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Trust Section */}
            <section className="py-12 bg-gray-50/50">
                <div className="container px-4 text-center">
                    <p className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-8">Trusted by Forward-Thinking Institutes</p>
                    <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                        {/* Logo Placeholders */}
                        {['Allied School', 'City School', 'Beaconhouse', 'LGS', 'Roots', 'Educators'].map((school, i) => (
                            <div key={i} className="flex items-center gap-2 font-bold text-xl text-gray-400">
                                <School className="h-6 w-6" /> {school}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Section */}
            <section className="py-24">
                <div className="container px-4 md:px-6 mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-bold font-serif mb-4 text-gray-900">Why Leading Schools Choose <br /> Sehat Bunyad</h2>
                        <p className="text-lg text-gray-600">Not just data collection. We improve grades, performance, and parental peace of mind.</p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="relative">
                            <div className="absolute -z-10 top-0 right-0 w-72 h-72 bg-amber-200 rounded-full blur-3xl opacity-30" />
                            <div className="absolute -z-10 bottom-0 left-0 w-72 h-72 bg-teal-200 rounded-full blur-3xl opacity-30" />
                            {/* Phone/App Mockup */}
                            <div className="relative mx-auto w-full max-w-md">
                                <div className="rounded-[3rem] border-8 border-gray-900 overflow-hidden shadow-2xl bg-white">
                                    <div className="h-8 bg-gray-900 w-full absolute top-0 left-0 z-20 flex justify-center">
                                        <div className="w-32 h-6 bg-black rounded-b-xl" />
                                    </div>
                                    <div className="pt-12 pb-8 px-6 space-y-6 bg-gray-50 min-h-[600px]">
                                        {/* App UI Header */}
                                        <div className="flex justify-between items-center">
                                            <div>
                                                <h4 className="font-bold text-lg">Hello, Principal</h4>
                                                <p className="text-xs text-gray-500">Bahria Town Campus</p>
                                            </div>
                                            <div className="h-10 w-10 rounded-full bg-gray-200" />
                                        </div>

                                        {/* Health Card */}
                                        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                                            <div className="flex justify-between mb-2">
                                                <span className="text-sm font-semibold">School Health Index</span>
                                                <span className="text-green-600 bg-green-50 px-2 py-0.5 rounded text-xs font-bold">+2.4%</span>
                                            </div>
                                            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                                <div className="h-full w-3/4 bg-green-500 rounded-full" />
                                            </div>
                                        </div>

                                        {/* Stats Grid */}
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="bg-blue-50 p-4 rounded-2xl">
                                                <TrendingUp className="h-6 w-6 text-blue-600 mb-2" />
                                                <div className="text-xl font-bold">85%</div>
                                                <div className="text-xs text-gray-600">BMI Normal</div>
                                            </div>
                                            <div className="bg-purple-50 p-4 rounded-2xl">
                                                <Activity className="h-6 w-6 text-purple-600 mb-2" />
                                                <div className="text-xl font-bold">120</div>
                                                <div className="text-xs text-gray-600">Checkups this month</div>
                                            </div>
                                        </div>

                                        {/* Student List */}
                                        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                                            <h5 className="font-semibold text-sm mb-3">Recent Reports</h5>
                                            {[1, 2, 3].map((i) => (
                                                <div key={i} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                                                    <div className="h-8 w-8 rounded-full bg-gray-100" />
                                                    <div className="flex-1">
                                                        <p className="text-sm font-medium">Student #{100 + i}</p>
                                                        <p className="text-xs text-gray-400">Grade 5-B</p>
                                                    </div>
                                                    <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded">Healthy</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-6">
                            {[
                                {
                                    icon: Activity,
                                    title: "Health Intelligence",
                                    desc: "Real-time dashboard for school admins to track overall student health metrics."
                                },
                                {
                                    icon: FileText,
                                    title: "Digital Records",
                                    desc: "Paperless, secure, and instant access to every student's health history."
                                },
                                {
                                    icon: Users,
                                    title: "Parent Engagement",
                                    desc: "Direct reporting to parents via the app, increasing trust and satisfaction."
                                },
                                {
                                    icon: Shield,
                                    title: "Data Security",
                                    desc: "Enterprise-grade encryption protecting sensitive student medical data."
                                }
                            ].map((feature, i) => (
                                <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow hover:border-amber-200">
                                    <div className="h-12 w-12 bg-amber-100 rounded-xl flex items-center justify-center text-amber-700 mb-4">
                                        <feature.icon className="h-6 w-6" />
                                    </div>
                                    <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                                    <p className="text-gray-600 text-sm">{feature.desc}</p>
                                </div>
                            ))}

                            <div className="sm:col-span-2 flex justify-center mt-8">
                                <Link href="#contact">
                                    <Button size="lg" className="rounded-full bg-amber-400 text-black hover:bg-amber-500 px-8">
                                        Schedule Your Consultation <ArrowRight className="ml-2 h-4 w-4" />
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Partnership Model */}
            <section className="py-20 bg-emerald-50/50">
                <div className="container px-4 md:px-6 mx-auto">
                    <div className="text-center mb-16">
                        <span className="text-emerald-600 font-semibold tracking-wider text-sm uppercase">Strategic Collaboration</span>
                        <h2 className="text-3xl md:text-4xl font-bold font-serif mt-2 text-emerald-950">A Partnership Model <br /> Built for School Growth</h2>
                    </div>

                    <div className="relative" id="how-it-works">
                        {/* Connection Line */}
                        <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-200 -translate-y-1/2 hidden md:block" />

                        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 relative z-10">
                            {[
                                { step: "01", title: "Audit", icon: FileText },
                                { step: "02", title: "Screening", icon: Activity },
                                { step: "03", title: "Analysis", icon: TrendingUp },
                                { step: "04", title: "Reporting", icon: Smartphone },
                                { step: "05", title: "Growth", icon: School },
                            ].map((item, i) => (
                                <div key={i} className="flex flex-col items-center text-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100 md:bg-transparent md:border-0 md:shadow-none">
                                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-2xl font-bold mb-4 shadow-sm relative z-20">
                                        <item.icon className="h-7 w-7" />
                                    </div>
                                    <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                                    <p className="text-xs text-emerald-600 font-bold">Step {item.step}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-16 bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-emerald-100 max-w-4xl mx-auto">
                        <div className="grid md:grid-cols-2 gap-8 items-center">
                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="h-10 w-10 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-700 flex-shrink-0">
                                        <CheckCircle2 className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg">Setup within 48 Hours</h4>
                                        <p className="text-gray-600 text-sm">Our team handles everything. No burden on your staff.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="h-10 w-10 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-700 flex-shrink-0">
                                        <CheckCircle2 className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg">Revenue Sharing</h4>
                                        <p className="text-gray-600 text-sm">Earn from referrals and value-added services.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="h-10 w-10 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-700 flex-shrink-0">
                                        <CheckCircle2 className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg">Marketing Support</h4>
                                        <p className="text-gray-600 text-sm">Co-branded materials to showcase your school&apos;s health initiative.</p>
                                    </div>
                                </div>
                            </div>
                            <div className="relative h-64 bg-gray-100 rounded-2xl overflow-hidden flex items-center justify-center">
                                <p className="text-gray-400 font-medium">Dashboard Preview</p>
                                {/* Overlay Button */}
                                <Button className="absolute bottom-4 right-4 bg-emerald-600 hover:bg-emerald-700 text-white gap-2">
                                    View Demo <ArrowRight className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Video Section */}
            <section className="py-24 bg-[#0f2d30] text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/assets/pattern.png')] opacity-5" />
                <div className="container px-4 text-center relative z-10">
                    <span className="inline-block py-1 px-3 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-6">
                        Principal to Principal
                    </span>
                    <h2 className="text-3xl md:text-5xl font-serif font-bold mb-8">
                        Don&apos;t Partner for Student Health... <br />
                        <span className="italic text-emerald-400">Until You Hear This</span>
                    </h2>

                    <div className="max-w-4xl mx-auto relative group cursor-pointer">
                        <div className="aspect-video bg-gray-800 rounded-3xl overflow-hidden relative shadow-2xl border border-white/10">
                            {/* Video Thumbnail Placeholder */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="h-20 w-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform">
                                    <Play className="h-8 w-8 text-white ml-1 fill-white" />
                                </div>
                            </div>
                            <div className="absolute bottom-6 left-6 text-left">
                                <p className="font-bold text-lg">Dr. Ayesha Khan</p>
                                <p className="text-sm text-gray-300">Principal, Beaconhouse School System</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Impact Stats */}
            <section className="py-20">
                <div className="container px-4 md:px-6 mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-serif font-bold text-gray-900">See How Schools Are <br /> <span className="italic text-emerald-600">Transforming</span></h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="p-8 rounded-3xl bg-green-50 border border-green-100">
                            <div className="h-12 w-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mb-6 font-bold text-xl">
                                <TrendingUp className="h-6 w-6" />
                            </div>
                            <h3 className="text-4xl font-bold text-green-900 mb-2">32%</h3>
                            <p className="font-bold text-gray-900 mb-2">Improvement in Attendance</p>
                            <p className="text-sm text-gray-600">Healthier students mean fewer sick days and better academic engagement.</p>
                        </div>

                        <div className="p-8 rounded-3xl bg-blue-50 border border-blue-100">
                            <div className="h-12 w-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-6 font-bold text-xl">
                                $
                            </div>
                            <h3 className="text-4xl font-bold text-blue-900 mb-2">$10k+</h3>
                            <p className="font-bold text-gray-900 mb-2">Saved Annually</p>
                            <p className="text-sm text-gray-600">Reducing health-related administrative burden and medical emergencies.</p>
                        </div>

                        <div className="p-8 rounded-3xl bg-amber-50 border border-amber-100">
                            <div className="h-12 w-12 bg-amber-100 rounded-xl flex items-center justify-center text-amber-600 mb-6 font-bold text-xl">
                                <Users className="h-6 w-6" />
                            </div>
                            <h3 className="text-4xl font-bold text-amber-900 mb-2">95%</h3>
                            <p className="font-bold text-gray-900 mb-2">Parent Renewal Rate</p>
                            <p className="text-sm text-gray-600">Parents trust schools that prioritize their children&apos;s long-term health.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Security Section */}
            <section className="py-20 bg-gray-50">
                <div className="container px-4 md:px-6 mx-auto text-center">
                    <span className="text-sm font-bold tracking-widest text-gray-400 uppercase mb-4 block">Compliance</span>
                    <h2 className="text-3xl font-serif font-bold text-gray-900 mb-12">Security, Privacy, and Trust — <span className="italic text-gray-500">Built Into the System</span></h2>

                    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        <div className="flex flex-col items-center">
                            <div className="h-16 w-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-gray-900 mb-4">
                                <Lock className="h-8 w-8" />
                            </div>
                            <h4 className="font-bold text-lg mb-2">256-bit SSL Encryption</h4>
                            <p className="text-sm text-gray-500">Bank-grade security for all data transmission.</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="h-16 w-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-gray-900 mb-4">
                                <Shield className="h-8 w-8" />
                            </div>
                            <h4 className="font-bold text-lg mb-2">Secure Cloud Infrastructure</h4>
                            <p className="text-sm text-gray-500">Hosted on redundant, secure servers with 99.9% uptime.</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="h-16 w-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-gray-900 mb-4">
                                <CheckCircle2 className="h-8 w-8" />
                            </div>
                            <h4 className="font-bold text-lg mb-2">School Data Ownership</h4>
                            <p className="text-sm text-gray-500">You own your data. We never sell or share it with third parties.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Form */}
            <section className="py-20" id="contact">
                <div className="container px-4 md:px-6 mx-auto max-w-4xl">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">See How This Works For Your School</h2>
                        <p className="text-gray-600">Get a custom plan and demo for your school within 24 hours.</p>
                    </div>

                    <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
                        <form className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">School Name *</label>
                                <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-400 bg-gray-50" placeholder="e.g. Beaconhouse Liberty" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">City *</label>
                                <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-400 bg-gray-50" placeholder="e.g. Lahore" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Contact Name *</label>
                                <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-400 bg-gray-50" placeholder="Your Full Name" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Phone / WhatsApp *</label>
                                <input type="tel" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-400 bg-gray-50" placeholder="+92 300 1234567" />
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <label className="text-sm font-medium">Email</label>
                                <input type="email" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-400 bg-gray-50" placeholder="principal@school.edu.pk" />
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <label className="text-sm font-medium">Student Count (Approx)</label>
                                <select className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-400 bg-gray-50">
                                    <option>Less than 500</option>
                                    <option>500 - 1,000</option>
                                    <option>1,000 - 2,500</option>
                                    <option>2,500+</option>
                                </select>
                            </div>
                            <div className="md:col-span-2 mt-4">
                                <Button size="lg" className="w-full bg-amber-400 hover:bg-amber-500 text-black font-bold h-14 rounded-xl text-lg">
                                    Request School Demo <ArrowRight className="ml-2 h-5 w-5" />
                                </Button>
                                <p className="text-center text-xs text-gray-500 mt-4">No credit card required. Free initial consultation.</p>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
}
