import { FaRobot, FaChartLine, FaShieldAlt } from "react-icons/fa";

const features = [
  {
    icon: <FaRobot size={40} className="text-blue-600" />,
    title: "AI Automation",
    description:
      "Automate repetitive business tasks with powerful AI workflows."
  },
  {
    icon: <FaChartLine size={40} className="text-blue-600" />,
    title: "Analytics Dashboard",
    description:
      "Track performance with real-time business insights."
  },
  {
    icon: <FaShieldAlt size={40} className="text-blue-600" />,
    title: "Enterprise Security",
    description:
      "Your business data is protected with enterprise-grade security."
  }
];

export default function Features() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center">
          Why Choose FlowSync AI?
        </h2>

        <p className="text-center text-gray-600 mt-4">
          Everything your team needs to automate smarter.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-14">

          {features.map((feature) => (
            <article
              key={feature.title}
              className="bg-white rounded-xl shadow-md p-8 hover:shadow-xl transition"
            >
              {feature.icon}

              <h3 className="text-2xl font-semibold mt-5">
                {feature.title}
              </h3>

              <p className="text-gray-600 mt-4">
                {feature.description}
              </p>
            </article>
          ))}

        </div>

      </div>
    </section>
  );
}