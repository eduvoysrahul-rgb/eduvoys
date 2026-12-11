import { CircleCheckBig } from "lucide-react";
import Image from "next/image";
import heroImage from "../../public/home_banner_right.webp";
import ContactUsPopup from "./ContactPopUp";

const Hero = () => {
  return (
    <section
      id="hero"
      className="bg-linear-to-br from-blue-50 to-white py-16 md:py-24"
    >
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-medium">
              Guided 10,000+ Students & Working Professional Across India
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              India's <span className="text-blue-600">Trusted</span> EdTech and
              Career Partner
            </h1>
            <p className="text-xl text-gray-600">
              Advance Your Career with{" "}
              <span className="font-semibold">India's Top UGC-Approved</span>{" "}
              Online Degree Programs,{" "}
              <span className="font-semibold">
                Designed for Working Professionals
              </span>
            </p>
            <div className="space-y-4">
              <ContactUsPopup
                trigger="Get Free Career Consultancy"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg font-medium hover:bg-blue-700 cursor-pointer transition"
              />
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <CircleCheckBig className="h-4 w-4 text-green-500" />
                <span>100% Free | No Obligation | Expert Guidance</span>
              </div>
            </div>
          </div>
          <div>
            <Image
              src={heroImage}
              alt="Professional woman with university logos"
              className="rounded-lg shadow-2xl w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
