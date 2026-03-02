"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, HeartPulse, Users } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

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

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden bg-gradient-to-b from-primary/5 to-background">
        <div className="container px-4 md:px-6 mx-auto relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="flex flex-col items-center text-center space-y-8 max-w-3xl mx-auto"
          >
            <motion.h1
              variants={fadeIn}
              className="text-4xl md:text-6xl font-bold tracking-tight text-foreground"
            >
              Transform Your Health, <br />
              <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-teal-500">
                Master Nutrition
              </span>
            </motion.h1>

            <motion.p
              variants={fadeIn}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl"
            >
              Join Pakistan&apos;s premier institute for Clinical Nutrition and Dietetics.
              Expert consultations for patients and professional training for future nutritionists.
            </motion.p>

            <motion.div
              variants={fadeIn}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link href="/appointments">
                <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-6 rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all">
                  Book Appointment
                </Button>
              </Link>
              <Link href="/academy">
                <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg px-8 py-6 rounded-full border-2 hover:bg-muted/50">
                  Explore Courses
                </Button>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={fadeIn}
              className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-6 w-full mt-4"
            >
              {[
                { label: "Patients Treated", value: "5,000+" },
                { label: "Students Trained", value: "1,200+" },
                { label: "Years Experience", value: "10+" },
                { label: "Research Papers", value: "50+" },
              ].map((stat, index) => (
                <div key={index} className="flex flex-col items-center p-4 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/50 transition-colors">
                  <span className="text-3xl font-bold text-primary">{stat.value}</span>
                  <span className="text-sm text-muted-foreground">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Services Cards in Hero - Full Width */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8 mt-16 text-left"
          >
            {[
              {
                icon: Users,
                title: "School Nutrition",
                desc: "Comprehensive health & nutrition programs for schools.",
                link: "/school-nutrition",
                color: "bg-green-50 text-green-600 border-green-100"
              },
              {
                icon: BookOpen,
                title: "Academy",
                desc: "Professional 1, 3, & 6-month specialized internships.",
                link: "/academy",
                color: "bg-blue-50 text-blue-600 border-blue-100"
              },
              {
                icon: HeartPulse,
                title: "Child Nutrition Clinic",
                desc: "Personalized diet plans for children's growth.",
                link: "/services",
                color: "bg-amber-50 text-amber-600 border-amber-100"
              }
            ].map((service, i) => (
              <motion.div
                key={i}
                variants={fadeIn}
                className="h-full"
              >
                <Link href={service.link} className="block group h-full">
                  <div className={`h-full p-8 rounded-3xl border ${service.color} hover:shadow-xl transition-all duration-300 relative overflow-hidden bg-white/80 backdrop-blur-sm`}>
                    <div className="flex items-start justify-between mb-6">
                      <div className={`p-4 rounded-2xl bg-white shadow-sm`}>
                        <service.icon className="h-8 w-8" />
                      </div>
                      <div className="h-8 w-8 rounded-full bg-white/50 flex items-center justify-center opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                        <ArrowRight className="h-5 w-5" />
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-gray-900">{service.title}</h3>
                    <p className="text-muted-foreground mb-0">
                      {service.desc}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 -z-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-50 translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 -z-10 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-3xl opacity-50 -translate-x-1/2 translate-y-1/2" />
      </section>

      {/* National Impact Section */}
      <section className="py-16 bg-white">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12 rounded-3xl bg-amber-50 p-8 md:p-12 border border-amber-100">
            <div className="w-full md:w-1/3 flex justify-center">
              <div className="relative w-48 h-48 md:w-64 md:h-64 mix-blend-multiply">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/wfp-logo.jpeg" alt="World Food Programme" className="object-contain w-full h-full" />
              </div>
            </div>
            <div className="w-full md:w-2/3 space-y-6">
              <h2 className="text-3xl font-bold text-amber-900">Why Nutrition Matters?</h2>
              <div className="space-y-4">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-amber-100">
                  <p className="text-lg md:text-xl font-medium text-amber-800">
                    &quot;At least <span className="font-bold text-red-600">USD $17 Billion</span> could be saved annually in Pakistan through smart investments in proven, low-cost, high-impact nutrition interventions.&quot;
                  </p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-amber-100">
                  <p className="text-lg text-gray-700">
                    &quot;Childhood stunting and deficiencies in iron and iodine hamper cognitive development, school achievement and adult productivity by <span className="font-bold text-red-600">2.5-19.8 percent</span>.&quot;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academy Preview Section */}
      <section className="py-20">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-12">
            <div>
              <span className="text-primary font-semibold tracking-wider uppercase text-sm">The Academy</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-2">Latest Courses & Internships</h2>
            </div>
            <Link href="/academy">
              <Button variant="outline" className="mt-4 md:mt-0 hidden md:inline-flex">View All Programs</Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Mock Course Cards */}
            {[1, 2, 3].map((item) => (
              <div key={item} className="rounded-xl overflow-hidden border border-border bg-card hover:shadow-lg transition-shadow">
                <div className="h-48 bg-muted animate-pulse" /> {/* Placeholder for Course Image */}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                      Certification
                    </span>
                    <span className="text-sm font-medium text-muted-foreground">3 Months</span>
                  </div>
                  <h3 className="text-lg font-bold mb-2">Advanced Clinical Nutrition Internship {item}</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Master the art of diet planning and patient assessment in a clinical setting.
                  </p>
                  <div className="flex items-center justify-between mt-4 md:mt-6">
                    <span className="text-lg font-bold">PKR 15,000</span>
                    <Button size="sm">Enroll Now</Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <Link href="/academy">
              <Button variant="outline" className="w-full">View All Programs</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-primary/5">
        <div className="container px-4 md:px-6 mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Success Stories</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Sana Ahmed", role: "Former Intern", quote: "The 3-month internship changed my career path. The practical exposure is unmatched." },
              { name: "Ali Khan", role: "Patient", quote: "I lost 15kg in 4 months with Dr. Rana's diet plan. Highly recommended!" },
              { name: "Dr. Fatima", role: "Associate", quote: "A professional platform that truly values research and evidence-based practice." },
            ].map((t, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.02 }}
                className="p-8 rounded-2xl bg-background shadow-sm border border-border/50"
              >
                <div className="flex justify-center mb-4">
                  <Users className="h-10 w-10 text-primary/40" />
                </div>
                <p className="text-muted-foreground mb-6 italic">&quot;{t.quote}&quot;</p>
                <h4 className="font-bold">{t.name}</h4>
                <span className="text-xs text-primary uppercase tracking-wide">{t.role}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
