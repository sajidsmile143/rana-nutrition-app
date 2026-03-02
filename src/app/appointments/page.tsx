"use client";

import { Button } from "@/components/ui/button";
import { Calendar, Clock, MapPin, Video } from "lucide-react";

export default function AppointmentPage() {
    return (
        <div className="flex flex-col min-h-screen pb-20">
            {/* Hero */}
            <section className="bg-primary/5 py-16">
                <div className="container px-4 md:px-6 mx-auto text-center">
                    <h1 className="text-4xl font-bold mb-4">Book an Appointment</h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Schedule your consultation with Dr. Rana. Choose between online video calls or in-person clinic visits.
                    </p>
                </div>
            </section>

            <section className="container px-4 md:px-6 mx-auto py-16">
                <div className="grid md:grid-cols-2 gap-12">
                    {/* Booking Options */}
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold mb-4">Select Consultation Type</h2>

                        <div className="p-6 rounded-2xl border-2 border-primary/20 hover:border-primary bg-card cursor-pointer transition-all">
                            <div className="flex items-start gap-4">
                                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                                    <Video className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-1">Online Consultation</h3>
                                    <p className="text-muted-foreground text-sm mb-2">Video call via WhatsApp/Zoom</p>
                                    <span className="font-semibold text-primary">PKR 2,500</span>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 rounded-2xl border border-border hover:border-primary bg-card cursor-pointer transition-all">
                            <div className="flex items-start gap-4">
                                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                                    <MapPin className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-1">In-Clinic Visit</h3>
                                    <p className="text-muted-foreground text-sm mb-2">Chohan Road, Islampura, Lahore</p>
                                    <span className="font-semibold text-primary">PKR 3,000</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-muted/30 p-6 rounded-xl mt-8">
                            <h4 className="font-semibold mb-2 flex items-center gap-2">
                                <Clock className="h-4 w-4" /> Clinic Timings
                            </h4>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                <li className="flex justify-between"><span>Monday - Saturday</span> <span>5:00 PM - 9:00 PM</span></li>
                                <li className="flex justify-between"><span>Sunday</span> <span>Closed</span></li>
                            </ul>
                        </div>
                    </div>

                    {/* Booking Form */}
                    <div className="bg-card border border-border rounded-2xl p-8 shadow-sm">
                        <h2 className="text-2xl font-bold mb-6">Patient Details</h2>
                        <form className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Full Name</label>
                                <input className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" placeholder="Enter your name" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Phone Number</label>
                                <input className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" placeholder="0300-1234567" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Preferred Date</label>
                                <div className="flex items-center border rounded-md px-3 py-2">
                                    <Calendar className="mr-2 h-4 w-4 opacity-50" />
                                    <input type="date" className="flex-1 bg-transparent text-sm focus:outline-none" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Reason for Visit</label>
                                <textarea className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" placeholder="Briefly describe your issue..." />
                            </div>
                            <Button className="w-full" size="lg">Confirm Booking</Button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
}
