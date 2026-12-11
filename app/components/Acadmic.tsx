"use client";
import React from "react";
import Image from "next/image";
import amity from "../../public/Amity University.webp";
import chandigarh from "../../public/Chandigarh University.webp";
import dpu from "../../public/DPU University.webp";
import lpu from "../../public/LPU-Online.png";
import manipal from "../../public/Manipal University.webp";
import nmims from "../../public/NMIMS University.webp";
import skkim from "../../public/Sikkim Manipal University.webp";
import symbiosis from "../../public/Sysmbiosis University.webp";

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

const Acadmic = () => {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our Academic Partners
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            We are authorized academic partners with India's leading
            UGC-recognized universities, serving as their Online MBA Academic
            Advisors and guiding your journey every step of the way.
          </p>
        </div>

        <div
          className="relative overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          }}
        >
          <div
            className="flex animate-scroll gap-8 md:gap-16 w-max"
            style={{ willChange: "transform" }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLDivElement).style.animationPlayState =
                "paused")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLDivElement).style.animationPlayState =
                "running")
            }
          >
            {[...partners, ...partners].map((partner, index) => (
              <div key={index} className="shrink-0">
                <Image
                  src={partner.src}
                  alt={partner.alt}
                  width={240}
                  height={80}
                  className="h-16 md:h-20 object-contain grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Acadmic;
