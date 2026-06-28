import Image from "next/image";
import { Quote, ArrowRight } from "lucide-react";

const SuccessStories = () => {
  const testimonials = [
    {
      quote: "Found our lead engineer in 72 hours. The quality blew us away.",
      name: "Alex Chen",
      role: "CEO, TechStart",
      avatar: "/avatars/alex-chen.jpg",
      results: "Hired 5 team members"
    },
    {
      quote: "After 3 months of failed recruiting, I had 3 perfect candidates in my inbox.",
      name: "Priya Patel",
      role: "HR Director, NextGen",
      avatar: "/avatars/priya-patel.jpg",
      results: "Saved $30k in agency fees"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-rose-600 bg-rose-100 rounded-full mb-4">
            REAL RESULTS
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 font-serif">
            Success stories from our community
          </h2>
        </div>

        {/* Testimonial Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-rose-100"
            >
              <Quote className="w-8 h-8 text-rose-300 mb-4" />
              <p className="text-lg text-gray-700 mb-6">"{testimonial.quote}"</p>
              <div className="flex items-center">
                <div className="relative w-12 h-12 rounded-full overflow-hidden mr-4 border-2 border-rose-100">
                  <Image 
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
                <div className="ml-auto bg-rose-100 text-rose-600 px-3 py-1 rounded-full text-sm font-medium">
                  {testimonial.results}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Banner */}
        <div className="bg-rose-600 rounded-xl p-8 md:p-10 text-white">
          <div className="grid md:grid-cols-4 gap-6 text-center">
            {[
              { value: "10M+", label: "Active Candidates" },
              { value: "50K+", label: "Startups Hiring" },
              { value: "94%", label: "Match Success Rate" },
              { value: "72h", label: "Avg. First Interview" }
            ].map((stat, index) => (
              <div key={index}>
                <p className="text-3xl font-bold mb-2">{stat.value}</p>
                <p className="text-rose-100 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <button className="px-8 py-4 bg-rose-600 hover:bg-rose-700 text-white rounded-lg font-medium text-lg inline-flex items-center transition-colors">
            Join Our Success Stories
            <ArrowRight className="ml-2 w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;