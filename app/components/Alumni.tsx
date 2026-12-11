import React from "react";
import Mayanak from "../../public/Mayanak.jpg";
import ICICI from "../../public/Icici-Lombard.jpg";
import Amit from "../../public/Amit.jpg";
import Parle from "../../public/Parle.jpg";
import Pratik from "../../public/Pratik.jpg";
import nilapawar from "../../public/nilapawar.jpg";
import Shubham from "../../public/shubham.jpg";
import PWC from "../../public/pwc.jpg";
import Vikram from "../../public/Vikram.jpg";
import TeamLease from "../../public/TeamLease.jpg";
import Kishan from "../../public/Kishan.jpg";
import Infinte from "../../public/Infinte.jpg";
import Shatrughan from "../../public/Shatrughan.jpg";
import F from "../../public/F.jpg";
import Durgesh from "../../public/Durgesh.jpg";
import cognizant from "../../public/cognizant.jpg";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import ContactUsPopup from "./ContactPopUp";

const alumni = [
  {
    Name: "Mayanak Gupta",
    Profile: Mayanak,
    Company: ICICI,
    CompanyName: "ICICI Lombard",
  },
  {
    Name: "Amit Kumar Sarkar",
    Profile: Amit,
    Company: Parle,
    CompanyName: "Parle",
  },
  {
    Name: "Pratik Patil",
    Profile: Pratik,
    Company: nilapawar,
    CompanyName: "Nilapawar",
  },
  {
    Name: "Shubham Bagaria",
    Profile: Shubham,
    Company: PWC,
    CompanyName: "PWC",
  },
  {
    Name: "Vikramaditya Haryani",
    Profile: Vikram,
    Company: TeamLease,
    CompanyName: "TeamLease",
  },
  {
    Name: "Kishan Mishra",
    Profile: Kishan,
    Company: Infinte,
    CompanyName: "Infinite",
  },
  {
    Name: "Shatrughan Prajapati",
    Profile: Shatrughan,
    Company: F,
    CompanyName: "F",
  },
  {
    Name: "Durgesh Kumar",
    Profile: Durgesh,
    Company: cognizant,
    CompanyName: "Cognizant",
  },
];

const Alumni = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our Alumni Work At
          </h2>
          <p className="text-gray-600">Top Organizations Across India</p>
        </div>

        <Carousel opts={{ align: "start", loop: true }} className="w-full">
          <CarouselContent className="mb-4">
            {alumni.map((alumnus, index) => (
              <CarouselItem
                key={index}
                className="pl-4 md:basis-1/3 lg:basis-1/5"
              >
                <div className="bg-white p-6 rounded-lg shadow-md text-center h-full transition-shadow duration-300 hover:shadow-2xl">
                  <div className="relative w-24 h-24 mx-auto mb-4">
                    <Image
                      src={alumnus.Profile}
                      alt={alumnus.Name}
                      fill
                      className="rounded-full object-cover"
                    />
                  </div>
                  <h3 className="text-lg font-bold mb-4">{alumnus.Name}</h3>
                  <div className="relative w-32 h-12 mx-auto">
                    <Image
                      src={alumnus.Company}
                      alt={alumnus.CompanyName}
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-0 -translate-x-1/2" />
          <CarouselNext className="right-0 translate-x-1/2" />
        </Carousel>
        <div className="text-center mt-12">
          <ContactUsPopup
            trigger="Click here to make your career"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors cursor-pointer"
          />
        </div>
      </div>
    </section>
  );
};

export default Alumni;
