import { Link } from "react-router-dom";

export default function CTA() {
  return (
    <section className="bg-blue-600 text-white py-20">
      <div className="max-w-5xl mx-auto px-6 text-center">

        <h2 className="text-4xl font-bold">
          Ready to Automate Your Business?
        </h2>

        <p className="mt-5 text-lg opacity-90">
          Join thousands of businesses using FlowSync AI.
        </p>

        <Link
          to="/pricing"
          className="inline-block mt-8 bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100"
        >
          View Pricing
        </Link>

      </div>
    </section>
  );
}