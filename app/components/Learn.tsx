import {
  CircleCheckBig,
  FileCheck,
  Headphones,
  UsersRound,
} from "lucide-react";

const Learn = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Learn How EDUVOYS Guides Your Success
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <CircleCheckBig size={32} className="text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3">
              Personal Goal Mapping
            </h3>
            <p className="text-gray-600">
              Analyze your background to match the perfect career-centric
              programs.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <UsersRound size={32} className="text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3">
              Elite University Matching
            </h3>
            <p className="text-gray-600">
              Connect you with India's top UGC-recognized universities for your
              field
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <FileCheck size={32} className="text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3">
              Quick Admission Mastery
            </h3>
            <p className="text-gray-600">
              Let us handle your paperwork for stress-free, lightning-fast
              approvals
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <Headphones size={32} className="text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3">
              Lifetime Career Support
            </h3>
            <p className="text-gray-600">
              Get round-the-clock guidance throughout the course and beyond.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Learn;
