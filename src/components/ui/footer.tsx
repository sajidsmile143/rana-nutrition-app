import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
    return (
        <footer className="w-full border-t bg-background">
            <div className="container mx-auto px-4 md:px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center space-x-2">
                            <div className="relative h-10 w-10 overflow-hidden rounded-full border border-primary/20">
                                <Image src="/assets/logo.jpg" alt="CHANS Logo" fill className="object-cover" />
                            </div>
                            <span className="text-xl font-bold tracking-tight text-primary">
                                CHANS
                            </span>
                        </Link>
                        <p className="text-sm text-muted-foreground">
                            Empowering the next generation of nutritionists with clinical excellence and academic rigor.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/services" className="hover:text-primary">Clinical Services</Link></li>
                            <li><Link href="/academy" className="hover:text-primary">Academy Courses</Link></li>
                            <li><Link href="/research" className="hover:text-primary">Research Papers</Link></li>
                            <li><Link href="/faculty" className="hover:text-primary">Our Faculty</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Legal</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="#" className="hover:text-primary">Privacy Policy</Link></li>
                            <li><Link href="#" className="hover:text-primary">Terms of Service</Link></li>
                            <li><Link href="#" className="hover:text-primary">Cookie Policy</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Contact</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li className="flex items-center space-x-2">
                                <MapPin className="h-4 w-4" />
                                <span>Chohan Road, Islampura, Lahore</span>
                            </li>
                            <li className="flex items-center space-x-2">
                                <Phone className="h-4 w-4" />
                                <span>0313-5786662</span>
                            </li>
                            <li className="flex items-center space-x-2">
                                <Mail className="h-4 w-4" />
                                <span>contact@nutriacademy.com</span>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
                    © {new Date().getFullYear()} CHANS (Child Health & Nutrition Solutions). All rights reserved.
                </div>
            </div>
        </footer>
    );
}
