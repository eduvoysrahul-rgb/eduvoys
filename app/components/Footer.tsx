"use client";
import React from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import amity from "../../public/Amity University.webp";
import chandigarh from "../../public/Chandigarh University.webp";
import dpu from "../../public/DPU University.webp";
import lpu from "../../public/LPU-Online.png";
import manipal from "../../public/Manipal University.webp";
import nmims from "../../public/NMIMS University.webp";
import skkim from "../../public/Sikkim Manipal University.webp";
import symbiosis from "../../public/Sysmbiosis University.webp";
import ContactUsPopup from "./ContactPopUp";

const partners = [
  { src: amity, alt: "Amity University" },
  { src: chandigarh, alt: "Chandigarh University" },
  { src: dpu, alt: "DPU University" },
  { src: lpu, alt: "LPU Online" },
  { src: manipal, alt: "Manipal University" },
  { src: nmims, alt: "NMIMS University" },
  { src: skkim, alt: "Sikkim Manipal University" },
  { src: symbiosis, alt: "Symbiosis University" },
];

const Footer = () => {
  return (
    <footer id="footer" className="bg-[#2a0a0c] text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <Image src="/logo.jpg" alt="Eduvoys - Learn. Grow. Succeed." width={150} height={150} className="mb-4 rounded-xl" />
            <p className="text-gray-400 text-sm mb-4">
              Upgrade Your Management Skills by Joining a community of learners
              focused on upskilling themselves, with capabilities required to
              meet global workplace challenges.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="text-gray-400 transition-colors hover:text-amber-400">Home</Link></li>
              <li><Link href="/about" className="text-gray-400 transition-colors hover:text-amber-400">About Us</Link></li>
              <li><Link href="/courses" className="text-gray-400 transition-colors hover:text-amber-400">Courses</Link></li>
              <li><Link href="/admission" className="text-gray-400 transition-colors hover:text-amber-400">Admission</Link></li>
              <li><Link href="/success-stories" className="text-gray-400 transition-colors hover:text-amber-400">Success Stories</Link></li>
              <li><Link href="/faq" className="text-gray-400 transition-colors hover:text-amber-400">FAQ</Link></li>
              <li><Link href="/careers" className="text-gray-400 transition-colors hover:text-amber-400">Careers</Link></li>
              <li><Link href="/contact" className="text-gray-400 transition-colors hover:text-amber-400">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="space-y-4 text-sm">
              <p className="text-gray-400">EDUVOYS</p>

              <div className="flex items-start space-x-2">
                <Phone className="h-5 w-5 text-amber-400 shrink-0 mt-1" />
                <Link
                  href="tel:8452021699"
                  className="text-gray-400 hover:text-amber-400 transition-colors"
                >
                  8452021699
                </Link>
              </div>
              {/* <div className="flex items-start space-x-2">
                <Mail className="h-5 w-5 text-amber-400 shrink-0 mt-1" />
                <Link
                  href="mailto:inquiry@eduvoys.com"
                  className="text-gray-400 hover:text-amber-400 transition-colors"
                >
                  inquiry@eduvoys.com
                </Link>
              </div> */}
              <div className="flex items-start space-x-2">
                <Mail className="h-5 w-5 text-amber-400 shrink-0 mt-1" />
                <Link
                  href="mailto:support@eduvoys.com"
                  className="text-gray-400 hover:text-amber-400 transition-colors"
                >
                  support@eduvoys.com
                </Link>
              </div>
            </div>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Associated with</h4>
            <div className="grid grid-cols-2 gap-4">
              {partners.map((partner) => (
                <Image
                  key={partner.alt}
                  src={partner.src}
                  alt={partner.alt}
                  className="h-10 object-contain grayscale hover:grayscale-0 transition-all"
                />
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 mt-8">
          <div className="text-center text-gray-400 text-sm">
            Copyright © 2026 All Rights Reserved By EDUVOYS |{" "}
            <Link
              href="/privacy-policy"
              className="hover:text-amber-400 transition-colors"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
