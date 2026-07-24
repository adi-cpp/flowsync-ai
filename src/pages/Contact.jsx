import { Helmet } from "react-helmet-async";

export default function Contact() {
  return (
    <>
      <Helmet>
  <title>Contact | FlowSync AI</title>

  <meta
    name="description"
    content="Contact FlowSync AI for product inquiries and business support."
  />

  <link
    rel="canonical"
    href="https://your-domain.vercel.app/contact"
  />
</Helmet>

      <section className="max-w-4xl mx-auto px-6 py-20">

        <h1 className="text-5xl font-bold text-center">
          Contact Us
        </h1>

        <p className="text-center text-gray-600 mt-4">
          We'd love to hear from you.
        </p>

        <form
          className="mt-12 space-y-6"
          aria-label="Contact Form"
        >

          <div>

            <label
              htmlFor="name"
              className="block font-medium mb-2"
            >
              Full Name
            </label>

            <input
              id="name"
              type="text"
              required
              autoComplete="name"
              placeholder="John Doe"
              className="w-full border rounded-lg p-4 focus:ring-2 focus:ring-blue-600 focus:outline-none"
            />

          </div>

          <div>

            <label
              htmlFor="email"
              className="block font-medium mb-2"
            >
              Email Address
            </label>

            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              placeholder="john@example.com"
              className="w-full border rounded-lg p-4 focus:ring-2 focus:ring-blue-600 focus:outline-none"
            />

          </div>

          <div>

            <label
              htmlFor="message"
              className="block font-medium mb-2"
            >
              Message
            </label>

            <textarea
              id="message"
              rows="6"
              required
              placeholder="Write your message..."
              className="w-full border rounded-lg p-4 focus:ring-2 focus:ring-blue-600 focus:outline-none"
            ></textarea>

          </div>

          <button
            type="submit"
            aria-label="Send Message"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg transition"
          >
            Send Message
          </button>

        </form>

      </section>
    </>
  );
}