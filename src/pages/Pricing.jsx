import { Helmet } from "react-helmet-async";

const plans = [
  {
    name: "Starter",
    price: "$19",
    features: [
      "5 AI Workflows",
      "Email Support",
      "Basic Analytics"
    ]
  },
  {
    name: "Professional",
    price: "$49",
    popular: true,
    features: [
      "Unlimited Workflows",
      "Priority Support",
      "Advanced Analytics",
      "API Access"
    ]
  },
  {
    name: "Enterprise",
    price: "Custom",
    features: [
      "Dedicated Manager",
      "Enterprise Security",
      "Custom Integrations"
    ]
  }
];

export default function Pricing() {
  return (
    <>
      <Helmet>
  <title>Pricing | FlowSync AI</title>

  <meta
    name="description"
    content="Affordable pricing plans for startups, businesses, and enterprises."
  />

  <link
    rel="canonical"
    href="https://flowsync-ai-pi.vercel.app/pricing"
  />
</Helmet>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <h1 className="text-5xl font-bold text-center">
          Pricing Plans
        </h1>

        <p className="text-center text-gray-600 mt-4">
          Choose the perfect plan for your business.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`rounded-xl shadow-lg p-8 ${
                plan.popular
                  ? "border-2 border-blue-600"
                  : ""
              }`}
            >
              {plan.popular && (
                <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm">
                  Most Popular
                </span>
              )}

              <h2 className="text-3xl font-bold mt-4">
                {plan.name}
              </h2>

              <p className="text-4xl text-blue-600 mt-4">
                {plan.price}
              </p>

              <ul className="mt-8 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature}>✔ {feature}</li>
                ))}
              </ul>

              <button className="mt-8 w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">
                Get Started
              </button>
            </article>
          ))}

        </div>
      </section>
    </>
  );
}