import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const general = [
  {
    que: "Who can benefit from EDUVOYS's online education programs and why?",
    ans: "EDUVOYS is ideal for students, fresh graduates, and working professionals who want flexible online education. If you're looking to upskill, switch careers, or earn a recognized degree without leaving your job, EDUVOYS is built for you.",
  },
  {
    que: "What does EDUVOYS help students with?",
    ans: "EDUVOYS helps you find the right online course and university based on your goals. We offer free career counselling, university comparisons, admission support, and post-enrollment guidance, so you're never on your own during your education journey.",
  },
  {
    que: "Are the courses and universities on EDUVOYS approved?",
    ans: "Yes, all the universities and programs available through EDUVOYS are UGC-approved and recognized in India. This means your degree is valid, credible, and suitable for career growth, higher studies, and professional opportunities.",
  },
  {
    que: "Why do learners choose EDUVOYS?",
    ans: "Learners choose EDUVOYS because we offer honest guidance, personalized support, and a hassle-free admission process. Trusted by 4,50,000+ learners across India, we focus on helping you make the right career decision—not just selling a course.",
  },
  {
    que: "What is EDUVOYS Career Solutions?",
    ans: "EDUVOYS Career Solutions is an online education and career guidance platform that helps learners across India choose the right UGC-approved online degree programs. We guide you from course selection to admission, making the entire process simple, transparent, and stress-free.",
  },
];

const admission = [
  {
    que: "Will EDUVOYS support me after I apply?",
    ans: "Absolutely. EDUVOYS provides end-to-end admission support, including application tracking, university coordination, and post-enrollment assistance to ensure a smooth onboarding experience.",
  },
  {
    que: "How does the admission process at EDUVOYS work?",
    ans: "The admission process at EDUVOYS is simple and guided. You start by submitting an online application, after which our counselors review your profile, recommend suitable UGC-approved programs, and assist you with documentation and university enrollment until your admission is confirmed.",
  },
  {
    que: "Can I get personalized counseling before admission?",
    ans: "Yes, EDUVOYS offers free personalized career counselling to help you choose the right course and university based on your goals, background, and career aspirations.",
  },
  {
    que: "Can working professionals apply for online programs?",
    ans: "Yes, online programs are designed specifically for working professionals. With flexible schedules, recorded lectures, and online exams, learners can easily balance work, studies, and personal commitments.",
  },
  {
    que: "What documents are required for admission?",
    ans: "Commonly required documents include academic mark sheets, degree certificates (if applicable), government-issued ID proof, passport-size photographs, and basic personal details. Our team helps you verify and submit the correct documents during the application process.",
  },
];

const course = [
  {
    que: "What are the benefits of taking online courses?",
    ans: "Online courses with EDUVOYS Career Solutions offer flexible, UGC-approved learning that fits around your work schedule. They provide industry-relevant curriculum, expert faculty, and personalized career support—helping you earn a recognized degree and advance your career without leaving your job.",
  },
  {
    que: "What technology or equipment do I need for online courses?",
    ans: "To enroll in online courses through EDUVOYS Career Solutions, you need a smartphone, tablet, or laptop with a stable internet connection. A basic webcam, microphone, and browser are sufficient to attend live classes, access recorded lectures, study materials, and online assessments seamlessly.",
  },
  {
    que: "How long does it take to complete the program?",
    ans: "The duration of online programs offered through EDUVOYS Career Solutions typically ranges from 1 to 2 years, depending on the course and university. Learners can progress at a flexible pace while completing the program within the UGC-approved timeline.",
  },
  {
    que: "What kind of support services are available for online students?",
    ans: "Online students at EDUVOYS Career Solutions receive dedicated career counselling, admission assistance, and continuous academic support throughout the program. This includes access to faculty guidance, learning portals, exam support, and post-admission assistance until course completion.",
  },
  {
    que: "Is the program fully online, or are there any on-campus requirements?",
    ans: "Yes, the program is fully online with no on-campus attendance required. All classes, exams, and academic interactions are conducted digitally, allowing learners to complete their degree from anywhere with complete flexibility.",
  },
];

const tabs = [
  { value: "general", label: "General", data: general },
  { value: "admission", label: "Admission Process", data: admission },
  { value: "course", label: "Course Information", data: course },
];

const FAQAccordion = ({ data }: { data: { que: string; ans: string }[] }) => (
  <Accordion type="single" collapsible className="w-full">
    {data.map((item, index) => (
      <AccordionItem key={index} value={`item-${index}`} className="border-b">
        <AccordionTrigger className="text-left text-sm font-medium hover:underline py-4">
          {item.que}
        </AccordionTrigger>
        <AccordionContent className="text-gray-600 pb-4 pt-0">
          {item.ans}
        </AccordionContent>
      </AccordionItem>
    ))}
  </Accordion>
);

const FAQ = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <Tabs defaultValue="general" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              {tabs.map((tab) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="cursor-pointer"
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {tabs.map((tab) => (
              <TabsContent key={tab.value} value={tab.value}>
                <FAQAccordion data={tab.data} />
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
