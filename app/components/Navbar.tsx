"use client";

import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import ContactUsPopup from "./ContactPopUp";

const tabs = [
  ["/", "Home"], ["/about", "About Us"], ["/courses", "Courses"], ["/admission", "Admission"],
  ["/success-stories", "Success Stories"], ["/faq", "FAQ"], ["/careers", "Careers"], ["/contact", "Contact Us"],
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const links = tabs.map(([href, label]) => (
    <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={pathname === href ? "page" : undefined}
      className={`rounded-full px-3 py-2 text-sm font-medium whitespace-nowrap transition ${pathname === href ? "bg-blue-700 text-white" : "text-gray-700 hover:bg-blue-50 hover:text-blue-700"}`}>
      {label}
    </Link>
  ));

  return (
    <nav className="sticky top-0 z-50 border-b-2 border-amber-400 bg-white shadow-sm">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-2 px-4">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo-mark.jpg" alt="" width={52} height={52} className="rounded-lg" priority />
          <span className="font-serif text-2xl font-bold text-blue-700">EDU<span className="text-amber-600">VOYS</span></span>
        </Link>
        <div className="hidden items-center gap-1 xl:flex">{links}</div>
        <div className="flex items-center gap-2">
          <a href="tel:8452021699" aria-label="Call us" className="hidden p-2 text-blue-700 sm:block"><Phone className="h-5 w-5" /></a>
          <ContactUsPopup trigger="Enquire Now" className="cursor-pointer rounded-full bg-amber-400 px-4 py-2 text-sm font-semibold text-gray-900 hover:bg-amber-300" />
          <button type="button" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open} className="p-2 xl:hidden">
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      {open && <div className="flex flex-col gap-1 border-t px-4 py-3 xl:hidden">{links}</div>}
    </nav>
  );
}
