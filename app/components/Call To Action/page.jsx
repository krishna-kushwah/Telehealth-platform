export default function FinalCTA() {
  return (
    <section className="py-24 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Headline */}
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
          Ready to Transform Your Healthcare?
        </h2>

        {/* Supporting Text */}
        <p className="text-gray-600 text-lg mb-10">
          Join thousands of patients and doctors using our platform daily to
          access fast, secure, and convenient healthcare.
        </p>

        {/* CTA Button */}
        <a
          href="/signup"
          className="inline-block px-8 py-4 bg-gradient-to-r from-blue-500 to-emerald-400 text-white text-lg font-semibold rounded-2xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
        >
          Get Started Today
        </a>
      </div>
    </section>
  );
}
