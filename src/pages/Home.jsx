import { Helmet } from "react-helmet-async";
import Features from "../components/Features";
import CTA from "../components/CTA";

export default function Home() {
  return (
    <>
        <Helmet>
  <title>FlowSync AI | AI Workflow Automation Platform</title>

  <meta
    name="description"
    content="FlowSync AI helps businesses automate workflows, improve productivity, and streamline operations using artificial intelligence."
  />

  <meta
    name="keywords"
    content="AI, Workflow Automation, SaaS, Business Automation, Artificial Intelligence"
  />

  <meta name="author" content="FlowSync AI" />

  <meta property="og:title" content="FlowSync AI" />

  <meta
    property="og:description"
    content="Automate your business workflows using AI."
  />

  <meta property="og:type" content="website" />

  <meta property="og:image" content="/preview.png" />

  <meta property="og:url" content="https://your-domain.vercel.app" />

  <meta property="og:site_name" content="FlowSync AI" />

  <meta name="twitter:card" content="summary_large_image" />

  <meta name="twitter:title" content="FlowSync AI" />

  <meta
    name="twitter:description"
    content="Automate your workflows with AI."
  />

  <link
    rel="canonical"
    href="https://your-domain.vercel.app/"
  />
</Helmet>

      {/* Hero */}

      <section className="max-w-7xl mx-auto px-6 py-28">

        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div>

            <h1 className="text-6xl font-bold leading-tight">
              Automate Your Workflow
              <span className="text-blue-600"> Using AI</span>
            </h1>

            <p className="mt-6 text-lg text-gray-600">
              Save time, reduce manual work, and boost productivity with
              intelligent workflow automation.
            </p>

            <div className="flex gap-5 mt-8">

              <button
               type="button"
               aria-label="Start your free trial"
              >
                 Start Free
              </button>

              <button
                type="button"
                aria-label="Book a product demonstration"
              >
                 Book Demo
              </button>

            </div>

          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900"
              alt="AI Dashboard"
              className="rounded-xl shadow-xl"
            />
          </div>

        </div>

      </section>

      <Features />

      <CTA />
     <script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "FlowSync AI",
      url: "https://your-domain.vercel.app",
      logo: "https://your-domain.vercel.app/logo.png",
      sameAs: [
        "https://linkedin.com",
        "https://twitter.com"
      ]
    })
  }}
/>
     <script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "FlowSync AI",
      operatingSystem: "Web",
      applicationCategory: "BusinessApplication",
      offers: {
        "@type": "Offer",
        price: "49",
        priceCurrency: "USD"
      }
    })
  }}
/>
    <script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is FlowSync AI?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "FlowSync AI is an AI-powered workflow automation platform."
          }
        },
        {
          "@type": "Question",
          name: "Can I try it for free?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. A free trial is available."
          }
        }
      ]
    })
  }}
/>
    </>
  );
}