import { Helmet } from "react-helmet-async";

export default function Product() {
  return (
    <>
      <Helmet>
  <title>Product | FlowSync AI</title>

  <meta
    name="description"
    content="Discover FlowSync AI's workflow automation features."
  />

  <link
    rel="canonical"
    href="https://flowsync-ai-pi.vercel.app/product"
  />
</Helmet>
      <section className="max-w-7xl mx-auto px-6 py-24">

        <h1 className="text-5xl font-bold">
          Powerful AI Features
        </h1>

        <div className="grid md:grid-cols-3 gap-8 mt-14">

          <div className="shadow-lg rounded-xl p-8">
            <h2 className="text-2xl font-bold">Workflow Builder</h2>
            <p className="mt-4 text-gray-600">
              Build automation visually with drag-and-drop workflows.
            </p>
          </div>

          <div className="shadow-lg rounded-xl p-8">
            <h2 className="text-2xl font-bold">Predictive Analytics</h2>
            <p className="mt-4 text-gray-600">
              AI predicts business outcomes using historical data.
            </p>
          </div>

          <div className="shadow-lg rounded-xl p-8">
            <h2 className="text-2xl font-bold">Cloud Integration</h2>
            <p className="mt-4 text-gray-600">
              Connect with your existing CRM, ERP, and cloud tools.
            </p>
          </div>

        </div>

      </section>
    </>
  );
}