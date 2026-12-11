import React from "react";

const About = () => {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="py-16 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              About EDUVOYS Career Solutions
            </h2>
          </div>
          <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
            <p>
              Eduvoys is an education and career guidance platform dedicated to
              helping students and working professionals build a successful
              future through quality online education programs and career
              opportunities.
            </p>
            <p>
              We specialize in providing guidance for Online MBA, BBA, and other
              professional courses from UGC-approved universities, helping
              students choose the right specialization based on their career
              goals.
            </p>
            <p>
              At Eduvoys, we believe education should be flexible, affordable,
              and career-oriented. Our mission is to bridge the gap between
              students and industry-ready education by offering:
            </p>
            <ul>
              <li>Online Degree Programs</li>
              <li>Career Counseling & Admission Support</li>
              <li>Scholarship & EMI Assistance</li>
              <li>Placement & Job Support</li>
              <li>Community Networking & Growth Opportunities</li>
            </ul>
            <p>
              Our goal is to empower students with the right knowledge, skills,
              and opportunities to achieve professional success and financial
              growth.
            </p>
            <span className="font-bold">Our Vision</span>
            <p>
              To become a trusted platform that transforms careers through
              accessible and industry-focused education.
            </p>
            <span className="font-bold">Our Mission</span>
            <p>
              To guide students toward better education, better careers, and
              better opportunities through personalized support and modern
              learning solutions.
            </p>
          </div>
          {/* <div className="text-center mt-8">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
              More About Us
            </button>
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default About;
