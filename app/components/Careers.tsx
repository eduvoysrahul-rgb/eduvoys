"use client";

import React, { useState } from "react";
import Image from "next/image";
import HR from "../../public/HR.webp";
import Finance from "../../public/finance.webp";
import Marketing from "../../public/marketing.webp";
import Operations from "../../public/oprations.webp";
import IT from "../../public/IT.webp";
import Healthcare from "../../public/healthcare.webp";
import Project from "../../public/project.webp";
import Business from "../../public/business.webp";
import {
  TrendingUp,
  Briefcase,
  Users,
  CheckCircle2,
  Mail,
  Phone,
  Send,
  ZoomIn,
  X,
  UserCheck,
} from "lucide-react";

interface JobOpening {
  id: string;
  title: string;
  vacancies: number;
  eligibility: string;
  responsibilities: string[];
}

const courses = [
  {
    title: "HR Management",
    tag: "High Demands",
    image: HR,
    description: "HR Management Description",
    salaryIncrease: "30-50%",
    careerRoles: "CHRO, HR Director",
  },
  {
    title: "Finance",
    tag: "High Demands",
    image: Finance,
    description:
      "Master financial management, investment strategies, and corporate finance",
    salaryIncrease: "40-60%",
    careerRoles: "CFO, Finance Manager",
  },
  {
    title: "Marketing",
    tag: "High Demands",
    image: Marketing,
    description:
      "Learn Marketing Research, Consumer Behaviour, Marketing of services.",
    salaryIncrease: "35-55%",
    careerRoles: "CMO, Marketing Manager, Brand Manager, Sales Manager",
  },
  {
    title: "Operations Management",
    tag: "High Demands",
    image: Operations,
    description:
      "Master supply chain, logistic, and process optimization strategies",
    salaryIncrease: "35-55%",
    careerRoles: "Operations Manager, Production Manager, Logistics Manager",
  },
  {
    title: "IT Management",
    tag: "Popular Choice",
    image: IT,
    description:
      "Managing critical IT resources, including networks, software, hardware, data, IT teams, and data centers.",
    salaryIncrease: "45-65%",
    careerRoles: "CTO, IT Directors",
  },
  {
    title: "Healthcare Management",
    tag: "Popular Choice",
    image: Healthcare,
    description:
      "Lead Healthcare organizations with specialized management expertise",
    salaryIncrease: "40-60%",
    careerRoles: "Hospital Admin, Healthcare Manager",
  },
  {
    title: "Project Management",
    tag: "Popular Choice",
    image: Project,
    description: "Manage projects, people, and processes from start to finish",
    salaryIncrease: "55-70%",
    careerRoles: "Director, Head of Department, Chief Executive",
  },
  {
    title: "Business Analytics",
    tag: "Popular Choice",
    image: Business,
    description: "Turn business data into meaningful insights",
    salaryIncrease: "50-60%",
    careerRoles: "Data Analyst, BI Analyst, Data Scientist, Consultant",
  },
];

const jobOpenings: JobOpening[] = [
  {
    id: "hr-intern",
    title: "HR Intern",
    vacancies: 3,
    eligibility: "Female Candidates Only",
    responsibilities: [
      "Recruitment & hiring support",
      "Interview coordination",
      "Onboarding & employee engagement",
      "HR operations and documentation",
    ],
  },
  {
    id: "customer-support-intern",
    title: "Customer Support Intern",
    vacancies: 5,
    eligibility: "Female Candidates Only",
    responsibilities: [
      "Handle customer queries via call & chat",
      "Assist clients with timely information and resolution",
      "Log and track incoming inquiries accurately",
      "Maintain helpful and polite communication standards",
    ],
  },
  {
    id: "sales-intern",
    title: "Sales Intern",
    vacancies: 5,
    eligibility: "Female Candidates Only",
    responsibilities: [
      "Generate new sales leads",
      "Pitch to potential clients",
      "Follow up with leads consistently",
      "Track outreach and conversion progress",
    ],
  },
  {
    id: "operations-intern",
    title: "Operations Intern",
    vacancies: 4,
    eligibility: "Female Candidates Only",
    responsibilities: [
      "Manage daily office operations",
      "Coordinate team workflows",
      "Assist in data & documentation",
      "Support process improvements",
    ],
  },
  {
    id: "web-dev-intern",
    title: "Web Development Intern",
    vacancies: 2,
    eligibility: "Female Candidates Only",
    responsibilities: [
      "Build and maintain web pages & features",
      "Develop responsive, user-friendly UI",
      "Test, debug, and fix UI issues and layout bugs",
      "Collaborate with team members on updates",
    ],
  },
];

// Replace with your official HR contact details
const HR_EMAIL = "hr@eduvoys.com";
const HR_PHONE = "+91 98765 43210";
const HR_WHATSAPP = "919876543210";

const Careers = () => {
  const [showPosterModal, setShowPosterModal] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    role: jobOpenings[0].title,
    qualification: "",
    portfolioLink: "",
    message: "",
  });

  const totalVacancies = jobOpenings.reduce(
    (acc, item) => acc + item.vacancies,
    0
  );

  const handleApplyForRole = (roleTitle: string) => {
    setFormData((prev) => ({ ...prev, role: roleTitle }));
    setSubmitted(false);
    const el = document.getElementById("job-apply-form");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Eduvoys Job Application: ${formData.role} - ${formData.fullName}`
    );
    const body = encodeURIComponent(
      `Hello Eduvoys HR Team,\n\n` +
        `I would like to apply for the "${formData.role}" position.\n\n` +
        `Candidate Details:\n` +
        `- Name: ${formData.fullName}\n` +
        `- Email: ${formData.email}\n` +
        `- Phone: ${formData.phone}\n` +
        `- Qualification: ${formData.qualification}\n` +
        `- Resume / Portfolio Link: ${formData.portfolioLink || "Not provided"}\n` +
        `- Note: ${formData.message || "N/A"}\n`
    );

    setSubmitted(true);
    window.location.href = `mailto:${HR_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="career" className="py-16 bg-white">
      <div className="container mx-auto px-4 space-y-16">
        {/* Existing Career Growth Courses Section */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Maximize Your Career Growth With
              <br />
              <span className="text-blue-600">
                Tailored Courses for Busy Professionals
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {courses.map((course) => (
              <div
                key={course.title}
                className="rounded-xl bg-white text-card-foreground shadow group hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={course.image}
                    alt={course.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <span className="inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent shadow absolute top-4 left-4 bg-orange-500 hover:bg-orange-600 text-white">
                    {course.tag}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{course.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    {course.description}
                  </p>

                  <div className="space-y-2">
                    <div className="flex items-center text-sm">
                      <TrendingUp className="h-4 w-4 text-green-500 mr-2 shrink-0" />
                      <span className="font-semibold">Avg. Salary Increase:</span>
                      <span className="ml-2 text-green-600 font-bold">
                        {course.salaryIncrease}
                      </span>
                    </div>
                    <div className="text-sm">
                      <span className="font-semibold">Career Roles:</span>
                      <p className="text-gray-600 mt-1">{course.careerRoles}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Job Vacancies & Hiring Poster Section */}
        <div
          id="vacancies"
          className="rounded-2xl border border-slate-200 bg-slate-50 p-6 md:p-10 space-y-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Hiring Image */}
            <div className="lg:col-span-5">
              <div
                onClick={() => setShowPosterModal(true)}
                className="group relative cursor-pointer overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
              >
                <img
                  src="/hiring.png"
                  alt="Eduvoys We're Hiring Poster"
                  className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-900 shadow">
                    <ZoomIn className="w-4 h-4" /> View Full Poster
                  </span>
                </div>
              </div>
            </div>

            {/* Overview & Direct HR Contact */}
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-100 text-pink-800 px-3 py-1 text-xs font-semibold">
                <UserCheck className="w-4 h-4" /> Female Candidates Only
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
                We&apos;re Hiring — Build Your Career with Eduvoys ({totalVacancies}{" "}
                Vacancies)
              </h2>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                Be a part of our dynamic team and kickstart your career journey.
                Explore our current internship openings below, apply for your
                preferred role, and connect directly with HR.
              </p>

              <div className="rounded-xl bg-white border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Contact Eduvoys HR
                  </p>
                  <p className="text-xs text-slate-500">
                    Reach out via email, phone, or WhatsApp
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={`mailto:${HR_EMAIL}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 hover:bg-slate-100"
                  >
                    <Mail className="w-3.5 h-3.5 text-blue-600" /> {HR_EMAIL}
                  </a>
                  <a
                    href={`tel:${HR_PHONE.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 hover:bg-slate-100"
                  >
                    <Phone className="w-3.5 h-3.5 text-green-600" /> {HR_PHONE}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Job Vacancy Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobOpenings.map((job) => (
              <div
                key={job.id}
                className="flex flex-col justify-between rounded-xl bg-white border border-slate-200 p-6 shadow-sm"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                      <Briefcase className="w-5 h-5" />
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-purple-100 text-purple-800 px-3 py-1 text-xs font-semibold">
                      <Users className="w-3.5 h-3.5" /> Vacancies: {job.vacancies}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-slate-900">
                      {job.title}
                    </h3>
                    <p className="text-xs font-semibold text-pink-600 mt-1">
                      {job.eligibility}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-2">
                      Roles &amp; Responsibilities
                    </p>
                    <ul className="space-y-1.5">
                      {job.responsibilities.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-sm text-slate-600"
                        >
                          <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => handleApplyForRole(job.title)}
                    className="w-full rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-4 text-sm transition cursor-pointer"
                  >
                    Apply for {job.title}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Candidate Application & Contact HR Form */}
          <div
            id="job-apply-form"
            className="rounded-xl bg-white border border-slate-200 p-6 md:p-8 shadow-sm"
          >
            <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-1">
              Apply &amp; Contact HR
            </h3>
            <p className="text-sm text-slate-600 mb-6">
              Applying for:{" "}
              <span className="font-semibold text-blue-600">
                {formData.role}
              </span>
            </p>

            {submitted && (
              <div className="mb-6 rounded-lg bg-green-50 border border-green-200 p-4 text-sm text-green-800">
                Application draft prepared for <strong>{formData.role}</strong>.
                You can also email{" "}
                <a href={`mailto:${HR_EMAIL}`} className="underline font-semibold">
                  {HR_EMAIL}
                </a>{" "}
                or message HR directly on{" "}
                <a
                  href={`https://wa.me/${HR_WHATSAPP}?text=${encodeURIComponent(
                    `Hello Eduvoys HR, I am applying for ${formData.role}. Name: ${formData.fullName}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-semibold"
                >
                  WhatsApp
                </a>
                .
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({ ...formData, fullName: e.target.value })
                    }
                    placeholder="Enter your full name"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Select Role *
                  </label>
                  <select
                    value={formData.role}
                    onChange={(e) =>
                      setFormData({ ...formData, role: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm bg-white focus:border-blue-600 focus:outline-none"
                  >
                    {jobOpenings.map((job) => (
                      <option key={job.id} value={job.title}>
                        {job.title} ({job.vacancies} Vacancies)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Qualification *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.qualification}
                    onChange={(e) =>
                      setFormData({ ...formData, qualification: e.target.value })
                    }
                    placeholder="e.g., BCA, B.Com, BBA, B.Tech"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Resume / Portfolio URL
                  </label>
                  <input
                    type="url"
                    value={formData.portfolioLink}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        portfolioLink: e.target.value,
                      })
                    }
                    placeholder="https://drive.google.com/..."
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Message for HR
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Share your skills, availability, or any questions for HR..."
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 text-sm transition cursor-pointer"
                >
                  <Send className="w-4 h-4" /> Submit &amp; Contact HR
                </button>

                <a
                  href={`https://wa.me/${HR_WHATSAPP}?text=${encodeURIComponent(
                    `Hello Eduvoys HR, I want to apply for ${formData.role}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-green-600 text-green-700 hover:bg-green-50 font-semibold px-4 py-2.5 text-sm transition"
                >
                  WhatsApp HR
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Poster Zoom Modal */}
      {showPosterModal && (
        <div
          onClick={() => setShowPosterModal(false)}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setShowPosterModal(false)}
              aria-label="Close poster modal"
              className="absolute top-3 right-3 z-10 rounded-full bg-black/70 text-white p-2 hover:bg-black"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src="/hiring.png"
              alt="Eduvoys Hiring Poster Full View"
              className="w-full max-h-[85vh] object-contain bg-slate-900"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default Careers;