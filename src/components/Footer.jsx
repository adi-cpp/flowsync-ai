export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-10 mt-20">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <h2 className="text-2xl font-bold mb-3">
          FlowSync AI
        </h2>

        <p className="text-gray-400">
          AI Workflow Automation Platform
        </p>

        <p className="mt-8 text-sm text-gray-400">
          © 2026 FlowSync AI. All rights reserved.
        </p>

        {/* Assignment Requirement */}
        <p className="mt-4 text-sm">
          Built for Digital Heroes Training Task •{" "}
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-blue-400"
          >
            digitalheroesco.com
          </a>
        </p>

      </div>
    </footer>
  );
}