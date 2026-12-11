import React from "react";

const stats = [
  {
    label: "Students Guided",
    value: "10000+",
  },
  {
    label: "Expert Mentors",
    value: "6+",
  },
  {
    label: "Partner Universities",
    value: "8",
  },
  {
    label: "Google Ratings",
    value: "4.5 /5",
  },
  {
    label: "Shiksha.com",
    value: "5 /5",
  },
  {
    label: "Learner Satisfaction",
    value: "100%",
  },
];

const Solutions = () => {
  return (
    <section className="py-16 bg-blue-600 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Why Choose EDUVOYS Career Solutions?
          </h2>
          <p className="text-blue-100 max-w-3xl mx-auto">
            With a growing learner base, expert mentors, and strong university
            partnerships, EDUVOYS bridges the gap between quality education and
            real-world opportunities.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">
                {stat.value}
              </div>
              <div className="text-blue-100">{stat.label}</div>
            </div>
          ))}
          {/* <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold mb-2">450,000+</div>
            <div className="text-blue-100">Students Guided</div> */}
          {/* </div> */}
        </div>
      </div>
    </section>
  );
};

export default Solutions;
