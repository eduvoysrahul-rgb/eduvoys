"use client";
import React, { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const courses = [
  "MBA",
  "MCA",
  "M.Com",
  "M.A.",
  "M.Sc",
  "BBA",
  "BCA",
  "B.A.",
  "B.Com",
  "Diploma",
  "PG Certificate",
  "PG Program",
];

const university = [
  "D. Y. Patil Vidyapeeth, Pune",
  "Amity Univeristy",
];


const indianStates = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry",
];

const labelClass = "text-sm font-medium text-gray-700 mb-1 block";

const ContactUs = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    state: "",
    district: "",
  });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "duplicate" | "error"
  >("idle");

  useEffect(() => {
    const existing = localStorage.getItem("eduvoys_submission");
    if (existing) setStatus("duplicate");
  }, []);

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const existing = localStorage.getItem("eduvoys_submission");
    if (existing) {
      setStatus("duplicate");
      return;
    }

    const url = process.env.NEXT_PUBLIC_GOOGLE_SHEET_URL;
    if (!url) {
      console.error("GOOGLE_SHEET_URL is not defined");
      setStatus("error");
      return;
    }

    setStatus("loading");

    try {
      await fetch(url, {
        method: "POST",
        body: JSON.stringify(form),
      });

      localStorage.setItem(
        "eduvoys_submission",
        JSON.stringify({ name: form.name, email: form.email }),
      );

      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="py-16 bg-linear-to-br from-blue-600 to-blue-700 text-white"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Confused about where to start from?
            </h2>
            <p className="text-blue-100 text-lg">
              Let our experts guide you! Book your 1-1 expert career counselling
              here.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-2xl p-8 text-gray-900">
            <h3 className="text-2xl font-bold mb-6 text-center">
              Free Career Counseling
            </h3>

            {status === "duplicate" ? (
              <div className="text-center py-8">
                <div className="text-5xl mb-4">✅</div>
                <h4 className="text-xl font-bold text-gray-800 mb-2">
                  Already Submitted!
                </h4>
                <p className="text-gray-600">
                  We have already received your enquiry. Our team will get in
                  touch with you soon.
                </p>
              </div>
            ) : status === "success" ? (
              <div className="text-center py-8">
                <div className="text-5xl mb-4">🎉</div>
                <h4 className="text-xl font-bold text-gray-800 mb-2">
                  Thank You, {form.name}!
                </h4>
                <p className="text-gray-600">
                  Your enquiry has been submitted. Our counsellor will contact
                  you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Row 1 */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className={labelClass}>Full Name *</label>
                    <Input
                      placeholder="Enter your name"
                      required
                      value={form.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Email Address *</label>
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      required
                      value={form.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                    />
                  </div>
                </div>

                {/* Row 2 */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className={labelClass}>Phone Number *</label>
                    <Input
                      type="tel"
                      placeholder="Enter your phone"
                      required
                      maxLength={10}
                      value={form.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Select University *</label>
                    <Select
                      required
                      onValueChange={(v) => handleChange("university", v)}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select a University" />
                      </SelectTrigger>
                      <SelectContent>
                        {university.map((c) => (
                          <SelectItem key={c} value={c}>
                            {c}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className={labelClass}>Select Course *</label>
                    <Select
                      required
                      onValueChange={(v) => handleChange("course", v)}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select a course" />
                      </SelectTrigger>
                      <SelectContent>
                        {courses.map((c) => (
                          <SelectItem key={c} value={c}>
                            {c}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Row 3 */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className={labelClass}>Select State *</label>
                    <Select
                      required
                      onValueChange={(v) => handleChange("state", v)}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select your state" />
                      </SelectTrigger>
                      <SelectContent className="max-h-60 overflow-y-auto">
                        {indianStates.map((s) => (
                          <SelectItem key={s} value={s}>
                            {s}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className={labelClass}>District (Optional)</label>
                    <Input
                      placeholder="Enter your district"
                      value={form.district}
                      onChange={(e) => handleChange("district", e.target.value)}
                    />
                  </div>
                </div>

                <p className="text-xs text-gray-500">
                  I hereby authorize you to send notifications via SMS/RCS
                  Messages/Promotional/Informational Messages
                </p>

                {status === "error" && (
                  <p className="text-sm text-red-500 text-center">
                    Something went wrong. Please try again.
                  </p>
                )}

                <Button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg"
                >
                  {status === "loading"
                    ? "Submitting..."
                    : "Get Free Counselling"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
