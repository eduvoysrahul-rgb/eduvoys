import { GraduationCap } from "lucide-react";
import ContactUsPopup from "./ContactPopUp";

const courses = [
  {
    title: "PG Courses",
    types: [
      "Online MBA",
      "Online MCA",
      "Online M.Com",
      "Online M.A.",
      "Online M.Sc",
    ],
  },
  {
    title: "UG Courses",
    types: ["Online BBA", "Online BCA", "Online B.A.", "Online B.Com"],
  },
  {
    title: "Certifications",
    types: ["Online Diploma", "Online PG Certificate"],
  },
  {
    title: "PGDM",
    types: ["Online PG Programs"],
  },
];

const Courses = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our Popular Courses
          </h2>
          <p className="text-gray-600">
            Find the right program to accelerate your career
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course) => (
            <div
              key={course.title}
              className="rounded-xl bg-card text-card-foreground shadow hover:shadow-xl transition-shadow duration-300"
            >
              <div className="p-6 bg-blue-50 rounded-t-xl">
                <div className="flex items-center space-x-2">
                  <GraduationCap size={24} className="text-blue-500" />
                  <h3 className="font-semibold tracking-tight text-xl">
                    {course.title}
                  </h3>
                </div>
              </div>

              <div className="p-6">
                <ul className="space-y-3 mb-6 list-disc list-inside">
                  {course.types.map((type) => (
                    <li
                      key={type}
                      className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer"
                    >
                      {type}
                    </li>
                  ))}
                </ul>
                <ContactUsPopup
                  trigger="Check Eligibility"
                  className="w-full h-9 px-4 py-2 rounded-md text-sm font-medium border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition-colors cursor-pointer"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;
