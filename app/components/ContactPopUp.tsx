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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";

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
  "Amity University",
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

type Status = "idle" | "loading" | "success" | "duplicate" | "error";

const ContactFormContent = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    university: "",
    course: "",
    state: "",
    district: "",
  });
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    if (localStorage.getItem("eduvoys_submission")) setStatus("duplicate");
  }, []);

  const handleChange = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (localStorage.getItem("eduvoys_submission")) {
      setStatus("duplicate");
      return;
    }

    const url = process.env.NEXT_PUBLIC_GOOGLE_SHEET_URL;
    if (!url) {
      setStatus("error");
      return;
    }

    setStatus("loading");
    try {
      await fetch(url, { method: "POST", body: JSON.stringify(form) });
      localStorage.setItem(
        "eduvoys_submission",
        JSON.stringify({ name: form.name, email: form.email }),
      );
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "duplicate") {
    return (
      <div className="text-center py-8">
        <div className="text-5xl mb-4">✅</div>
        <h4 className="text-xl font-bold text-gray-800 mb-2">
          Already Submitted!
        </h4>
        <p className="text-gray-500 text-sm">
          We&apos;ve already received your enquiry. Our team will get in touch soon.
        </p>
      </div>
    );
  }

  if (status === "success") {
    return (
      <div className="text-center py-8">
        <div className="text-5xl mb-4">🎉</div>
        <h4 className="text-xl font-bold text-gray-800 mb-2">
          Thank You, {form.name}!
        </h4>
        <p className="text-gray-500 text-sm">
          Your enquiry has been submitted. Our counsellor will contact you
          within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
          <Select required onValueChange={(v) => handleChange("university", v)}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select a University" />
            </SelectTrigger>
            <SelectContent>
              {university.map((u) => (
                <SelectItem key={u} value={u}>
                  {u}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className={labelClass}>Select Course *</label>
          <Select required onValueChange={(v) => handleChange("course", v)}>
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

        <div>
          <label className={labelClass}>Select State *</label>
          <Select required onValueChange={(v) => handleChange("state", v)}>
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

        <div className="md:col-span-3">
          <label className={labelClass}>District (Optional)</label>
          <Input
            placeholder="Enter your district"
            value={form.district}
            onChange={(e) => handleChange("district", e.target.value)}
          />
        </div>
      </div>

      <p className="text-xs text-gray-400">
        I hereby authorize you to send notifications via SMS/RCS
        Messages/Promotional/Informational Messages.
      </p>

      {status === "error" && (
        <p className="text-sm text-red-500 text-center">
          Something went wrong. Please try again.
        </p>
      )}

      <Button
        type="submit"
        disabled={status === "loading"}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-5 text-base"
      >
        {status === "loading" ? "Submitting..." : "Get Free Counselling"}
      </Button>
    </form>
  );
};

type ContactUsPopupProps = {
  trigger?: React.ReactNode;
  className?: string;
  autoOpen?: boolean;
};

const ContactUsPopup = ({ trigger, className, autoOpen }: ContactUsPopupProps) => {
  const [open, setOpen] = useState(false);

  // Opens by itself 2 seconds after the website loads, unless this visitor already sent an enquiry.
  useEffect(() => {
    if (!autoOpen || localStorage.getItem("eduvoys_submission")) return;
    const timer = setTimeout(() => setOpen(true), 2000);
    return () => clearTimeout(timer);
  }, [autoOpen]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {!autoOpen && (
        <DialogTrigger asChild>
          <button className={className}>
            {trigger ?? "Get Free Counselling"}
          </button>
        </DialogTrigger>
      )}

      <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto pb-6">
        <DialogHeader className="mb-2">
          <DialogTitle className="text-2xl font-bold text-gray-900 text-center">
            Free Career Counseling
          </DialogTitle>
          <DialogDescription className="text-center text-gray-500">
            Let our experts guide you! Book your 1-on-1 expert career
            counselling session.
          </DialogDescription>
        </DialogHeader>

        <ContactFormContent />
      </DialogContent>
    </Dialog>
  );
};

export default ContactUsPopup;
