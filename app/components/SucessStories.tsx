import { Star } from "lucide-react";
import React from "react";

const Stories = [
  {
    name: "Nikhil Londhe",
    course: "Online MBA Graduate",
    review:
      "EDUVOYS is an excellent education consultancy! The team is professional, transparent, and always ready to help. They guided me step-by-step through the admission process and suggested the best university for my career goals.",
  },
  {
    name: "Sneha Patil",
    course: "MCA Student",
    review:
      "Very smooth admission support. EDUVOYS helped with EMI options, documentation and fast enrollment.",
  },
  {
    name: "Vanita Gurav",
    course: "Online MBA Graduate",
    review:
      "The best place for online education guidance! EDUVOYS helped me shortlist the right MBA course based on my career interest. Thank you for your support.",
  },
  {
    name: "Shatrughan Prajapati",
    course: "Online MBA Graduate",
    review:
      "Exceptional assistance provided by your employee, Shivani Maam, throughout my MBA admission process. Her guidance and support were invaluable.",
  },
  {
    name: "Mohit Ingle",
    course: "MBA Student",
    review:
      "EDUVOYS made my online MBA admission journey effortless! The team guided me at every step.",
  },
  {
    name: "Vikas Kumar",
    course: "BCA Graduate",
    review:
      "The team guided me throughout my degree. I secured a better job with a higher package after completion.",
  },
];

const SucessStories = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Success Stories: Real Learners, Real Results
          </h2>
          <p className="text-gray-600">
            Join 4,50,000+ Plus Learners Who Trust Learning with Us
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Stories.map((story) => (
            <div
              key={story.name}
              className="rounded-xl border bg-card text-card-foreground shadow hover:shadow-xl transition-shadow duration-300"
            >
              <div className="p-6">
                <div className="flex mb-3">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                </div>
                <p className="text-gray-700 mb-4 italic">"{story.review}"</p>
                <div className="border-t pt-4">
                  <p className="font-semibold">{story.name}</p>
                  <p className="text-sm text-gray-600">{story.course}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SucessStories;
