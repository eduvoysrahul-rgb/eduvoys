<<<<<<< HEAD
"use client";

import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  Briefcase,
  Users,
  CheckCircle2,
  Mail,
  Phone,
  Send,
  ZoomIn,
  X,
  UserCheck,
  Sparkles,
} from "lucide-react";

interface JobOpening {
  id: string;
  title: string;
  vacancies: number;
  eligibility: string;
  responsibilities: string[];
}

const JOB_OPENINGS: JobOpening[] = [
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

// Official Eduvoys HR contact details yahan update karein
const HR_EMAIL = "hr@eduvoys.com";
const HR_PHONE = "+91 98929 88378";
const HR_WHATSAPP = "919892988378";

export default function CareersPage() {
  const [showPosterModal, setShowPosterModal] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    role: JOB_OPENINGS[0].title,
    qualification: "",
    portfolioLink: "",
    message: "",
  });

  const totalVacancies = JOB_OPENINGS.reduce(
    (sum, job) => sum + job.vacancies,
    0
  );

  const handleApplyClick = (roleTitle: string) => {
    setFormData((prev) => ({ ...prev, role: roleTitle }));
    setSubmitted(false);
    document
      .getElementById("job-apply-form")
      ?.scrollIntoView({ behavior: "smooth" });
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
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />

      {/* Top Banner */}
      <section className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white py-14 px-4">
        <div className="container mx-auto max-w-6xl text-center space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-blue-200 border border-white/15">
            <Sparkles className="w-4 h-4" /> We&apos;re Hiring — {totalVacancies}{" "}
            Open Positions
          </span>
          <h1 className="text-3xl md:text-5xl font-bold">
            Build Your Career with Eduvoys
          </h1>
          <p className="max-w-2xl mx-auto text-slate-200 text-sm md:text-base">
            Be a part of our dynamic team and kickstart your career journey. Go
            through our current openings below and apply directly to HR.
          </p>
        </div>
      </section>

      {/* Hiring Image & HR Direct Contact */}
      <section className="container mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
          <div className="lg:col-span-5">
            <div
              onClick={() => setShowPosterModal(true)}
              className="group relative cursor-pointer overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-sm"
            >
              <img
                src="/hiring.png"
                alt="Eduvoys We're Hiring Poster"
                className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 transition inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-900 shadow">
                  <ZoomIn className="w-4 h-4" /> Click to Zoom Poster
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-100 text-pink-800 px-3 py-1 text-xs font-semibold">
              <UserCheck className="w-4 h-4" /> Female Candidates Only
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
              Join Our Team ({totalVacancies} Internship Vacancies)
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              We are hiring interns across{" "}
              <strong>
                HR, Customer Support, Sales, Operations, and Web Development
              </strong>
              . Review the job descriptions below, select the role that fits you
              best, and connect with our HR team.
            </p>

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Contact Eduvoys HR Desk
                </p>
                <p className="text-xs text-slate-500">
                  Email, call, or WhatsApp for application queries
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href={`mailto:${HR_EMAIL}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 hover:bg-slate-100"
                >
                  <Mail className="w-3.5 h-3.5 text-blue-600" /> {HR_EMAIL}
                </a>
                <a
                  href={`tel:${HR_PHONE.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 hover:bg-slate-100"
                >
                  <Phone className="w-3.5 h-3.5 text-green-600" /> {HR_PHONE}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Job Vacancies Cards */}
      <section className="container mx-auto max-w-6xl px-4 pb-12">
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
            Current Job Vacancies
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Click &ldquo;Apply&rdquo; on any role to submit your details to HR.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {JOB_OPENINGS.map((job) => (
            <div
              key={job.id}
              className="flex flex-col justify-between rounded-xl bg-white border border-slate-200 p-6 shadow-sm hover:shadow-md transition"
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
                    Job Description &amp; Responsibilities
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
                  onClick={() => handleApplyClick(job.title)}
                  className="w-full rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-4 text-sm transition cursor-pointer"
                >
                  Apply for {job.title}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Candidate Application & Contact HR Form */}
      <section
        id="job-apply-form"
        className="container mx-auto max-w-4xl px-4 pb-16 w-full"
      >
        <div className="rounded-2xl bg-white border border-slate-200 p-6 md:p-8 shadow-sm">
          <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-1">
            Apply &amp; Contact HR
          </h3>
          <p className="text-sm text-slate-600 mb-6">
            Selected Role:{" "}
            <span className="font-semibold text-blue-600">{formData.role}</span>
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
                  Position *
                </label>
                <select
                  value={formData.role}
                  onChange={(e) =>
                    setFormData({ ...formData, role: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm bg-white focus:border-blue-600 focus:outline-none"
                >
                  {JOB_OPENINGS.map((job) => (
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
                  Resume / Google Drive / Portfolio URL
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
      </section>

      {/* Full Poster Zoom Modal */}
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

      <Footer />
    </div>
  );
=======
"use client";

import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  Briefcase,
  Users,
  CheckCircle2,
  Mail,
  Phone,
  Send,
  ZoomIn,
  X,
  UserCheck,
  Sparkles,
} from "lucide-react";

interface JobOpening {
  id: string;
  title: string;
  vacancies: number;
  eligibility: string;
  responsibilities: string[];
}

const JOB_OPENINGS: JobOpening[] = [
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

// Official Eduvoys HR contact details yahan update karein
const HR_EMAIL = "hr@eduvoys.com";
const HR_PHONE = "+91 98765 43210";
const HR_WHATSAPP = "919876543210";

export default function CareersPage() {
  const [showPosterModal, setShowPosterModal] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    role: JOB_OPENINGS[0].title,
    qualification: "",
    portfolioLink: "",
    message: "",
  });

  const totalVacancies = JOB_OPENINGS.reduce(
    (sum, job) => sum + job.vacancies,
    0
  );

  const handleApplyClick = (roleTitle: string) => {
    setFormData((prev) => ({ ...prev, role: roleTitle }));
    setSubmitted(false);
    document
      .getElementById("job-apply-form")
      ?.scrollIntoView({ behavior: "smooth" });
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
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />

      {/* Top Banner */}
      <section className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white py-14 px-4">
        <div className="container mx-auto max-w-6xl text-center space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-blue-200 border border-white/15">
            <Sparkles className="w-4 h-4" /> We&apos;re Hiring — {totalVacancies}{" "}
            Open Positions
          </span>
          <h1 className="text-3xl md:text-5xl font-bold">
            Build Your Career with Eduvoys
          </h1>
          <p className="max-w-2xl mx-auto text-slate-200 text-sm md:text-base">
            Be a part of our dynamic team and kickstart your career journey. Go
            through our current openings below and apply directly to HR.
          </p>
        </div>
      </section>

      {/* Hiring Image & HR Direct Contact */}
      <section className="container mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
          <div className="lg:col-span-5">
            <div
              onClick={() => setShowPosterModal(true)}
              className="group relative cursor-pointer overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-sm"
            >
              <img
                src="/hiring.png"
                alt="Eduvoys We're Hiring Poster"
                className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 transition inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-900 shadow">
                  <ZoomIn className="w-4 h-4" /> Click to Zoom Poster
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-100 text-pink-800 px-3 py-1 text-xs font-semibold">
              <UserCheck className="w-4 h-4" /> Female Candidates Only
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
              Join Our Team ({totalVacancies} Internship Vacancies)
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              We are hiring interns across{" "}
              <strong>
                HR, Customer Support, Sales, Operations, and Web Development
              </strong>
              . Review the job descriptions below, select the role that fits you
              best, and connect with our HR team.
            </p>

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Contact Eduvoys HR Desk
                </p>
                <p className="text-xs text-slate-500">
                  Email, call, or WhatsApp for application queries
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href={`mailto:${HR_EMAIL}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 hover:bg-slate-100"
                >
                  <Mail className="w-3.5 h-3.5 text-blue-600" /> {HR_EMAIL}
                </a>
                <a
                  href={`tel:${HR_PHONE.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 hover:bg-slate-100"
                >
                  <Phone className="w-3.5 h-3.5 text-green-600" /> {HR_PHONE}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Job Vacancies Cards */}
      <section className="container mx-auto max-w-6xl px-4 pb-12">
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
            Current Job Vacancies
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Click &ldquo;Apply&rdquo; on any role to submit your details to HR.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {JOB_OPENINGS.map((job) => (
            <div
              key={job.id}
              className="flex flex-col justify-between rounded-xl bg-white border border-slate-200 p-6 shadow-sm hover:shadow-md transition"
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
                    Job Description &amp; Responsibilities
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
                  onClick={() => handleApplyClick(job.title)}
                  className="w-full rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-4 text-sm transition cursor-pointer"
                >
                  Apply for {job.title}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Candidate Application & Contact HR Form */}
      <section
        id="job-apply-form"
        className="container mx-auto max-w-4xl px-4 pb-16 w-full"
      >
        <div className="rounded-2xl bg-white border border-slate-200 p-6 md:p-8 shadow-sm">
          <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-1">
            Apply &amp; Contact HR
          </h3>
          <p className="text-sm text-slate-600 mb-6">
            Selected Role:{" "}
            <span className="font-semibold text-blue-600">{formData.role}</span>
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
                  Position *
                </label>
                <select
                  value={formData.role}
                  onChange={(e) =>
                    setFormData({ ...formData, role: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm bg-white focus:border-blue-600 focus:outline-none"
                >
                  {JOB_OPENINGS.map((job) => (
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
                  Resume / Google Drive / Portfolio URL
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
      </section>

      {/* Full Poster Zoom Modal */}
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

      <Footer />
    </div>
  );
>>>>>>> 40e166aa420a257a96d6f56c36a09b463855eaf3
}
