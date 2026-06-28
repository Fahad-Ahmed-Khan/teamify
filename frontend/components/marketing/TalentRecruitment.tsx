import {
  Zap,
  Eye,
  Send,
  Users,
  Clock,
  Settings,
  Calendar,
} from "lucide-react";

const TalentRecruitment = () => {
  return (
    <section className="bg-white border-b pb-10">
      <div className="grid md:grid-cols-2">
        {/* Job Seekers Column */}
        <div className="py-20 px-10 md:py-28 md:px-20">
          <div className="mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-800">
              Why job seekers love us
            </h3>
          </div>

          <ul className="space-y-10">
            {[
              {
                icon: <Zap className="w-5 h-5" />,
                title: "Direct founder access",
                desc: "Connect directly with founders at top startups - no third party recruiters."
              },
              {
                icon: <Eye className="w-5 h-5" />,
                title: "Full transparency",
                desc: "Salary, stock options, and benefits all upfront before applying."
              },
              {
                icon: <Send className="w-5 h-5" />,
                title: "One-click applications",
                desc: "Your profile is all you need - no cover letters required."
              },
              {
                icon: <Users className="w-5 h-5" />,
                title: "Exclusive opportunities",
                desc: "Unique jobs at startups you won't find elsewhere."
              }
            ].map((item, index) => (
              <li key={index} className="flex">
                <div className="flex-shrink-0 mr-5 flex items-center justify-center w-10 h-10 rounded-full border-2 border-rose-500 text-rose-500">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-800">{item.title}</h4>
                  <p className="mt-1 text-gray-600">{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-12 flex flex-wrap gap-4">
            <button className="px-6 py-3 bg-rose-600 hover:bg-rose-700 text-white rounded-lg font-medium transition-colors">
              Learn More
            </button>
            <button className="px-6 py-3 bg-white border-2 border-rose-600 text-rose-600 hover:bg-rose-50 rounded-lg font-medium transition-colors">
              Sign Up
            </button>
          </div>
        </div>

        {/* Recruiters Column */}
        <div className="bg-gradient-to-br from-rose-50 to-white py-20 px-10 md:py-28 md:px-20">
          <div className="mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-800">
              Why recruiters love us
            </h3>
          </div>

          <ul className="space-y-10">
            {[
              {
                icon: <Users className="w-5 h-5" />,
                title: "Massive talent pool",
                desc: "10M+ engaged, startup-ready candidates."
              },
              {
                icon: <Clock className="w-5 h-5" />,
                title: "10-minute setup",
                desc: "Job posts, company branding, and HR tools - all free."
              },
              {
                icon: <Settings className="w-5 h-5" />,
                title: "Seamless ATS integration",
                desc: "Free built-in tracking or connect your existing system."
              },
              {
                icon: <Calendar className="w-5 h-5" />,
                title: "AI-powered recruiting",
                desc: "RecruiterCloud scans 500M+ candidates and schedules interviews."
              }
            ].map((item, index) => (
              <li key={index} className="flex">
                <div className="flex-shrink-0 mr-5 flex items-center justify-center w-10 h-10 rounded-full border-2 border-rose-500 text-rose-500">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-800">{item.title}</h4>
                  <p className="mt-1 text-gray-600">{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-12">
            <button className="px-6 py-3 bg-rose-600 hover:bg-rose-700 text-white rounded-lg font-medium transition-colors">
              Need Talent? Get Started
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TalentRecruitment;