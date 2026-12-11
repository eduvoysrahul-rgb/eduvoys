import Image from "next/image";
import Budget from "../../public/budget.webp";
import Career from "../../public/career.webp";
import Exlusive from "../../public/exclusive.webp";
import Expert from "../../public/expertcounselling.webp";
import Streamline from "../../public/streamline.webp";
import Support from "../../public/support.webp";
import ContactUsPopup from "./ContactPopUp";

const offers = [
  {
    title: "Expert One-to-One Career Counselling",
    description:
      "Personalized program recommendations aligned with your career goals and industry demands.",
    image: Expert,
  },
  {
    title: "Exclusively UGC-Approved Universities",
    description:
      "Partnerships only with India's most accredited institutions, with degrees recognized nationwide.",
    image: Exlusive,
  },
  {
    title: "Budget-friendly Courses With Easy EMI",
    description:
      "Affordable fees with easy EMI options starting at ₹4583/month, no financial barriers to your future.",
    image: Budget,
  },
  {
    title: "Streamlined End-to-End Admission Support",
    description:
      "We handle everything from course selection to final registration, ensuring fast enrollment.",
    image: Streamline,
  },
  {
    title: "24/7 Dedicated Student Support Team",
    description:
      "Instant help for LMS access, exam schedules, technical issues, and academic queries.",
    image: Support,
  },
  {
    title: "Proven Career Assistance & Acceleration",
    description:
      "Resume optimization, mock interviews, and job market insights tailored for your success.",
    image: Career,
  },
];

const Offer = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What We Offer</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            EDUVOYS delivers career-transforming online education trusted by
            4,50,000+ learners across India, combining UGC-approved degrees,
            personalized guidance, and end-to-end support for real professional
            growth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {offers.map((offer) => (
            <div
              key={offer.title}
              className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="mb-4">
                <Image
                  src={offer.image}
                  alt={offer.title}
                  className="h-16 w-16"
                />
              </div>
              <h3 className="text-xl font-semibold mb-3">{offer.title}</h3>
              <p className="text-gray-600">{offer.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <ContactUsPopup
            trigger="Get Free Counseling"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold cursor-pointer transition-colors"
          />
        </div>
      </div>
    </section>
  );
};

export default Offer;
