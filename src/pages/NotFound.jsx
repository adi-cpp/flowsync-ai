import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>404 | Page Not Found</title>
      </Helmet>

      <section className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
        <h1 className="text-6xl font-bold text-blue-600">404</h1>

        <h2 className="text-3xl font-semibold mt-4">
          Page Not Found
        </h2>

        <p className="mt-4 text-gray-600 max-w-md">
          Sorry, the page you're looking for doesn't exist or has been moved.
        </p>

        <Link
          to="/"
          className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Back to Home
        </Link>
      </section>
    </>
  );
}