import { UserPlus, Search, CreditCard, Video } from "lucide-react";

export default function HowItWorks() {
  return (
    <section className="py-24 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Section Badge */}
        <span className="inline-block mb-4 px-4 py-1 text-sm font-semibold text-blue-600 bg-blue-100 rounded-full">
          How It Works
        </span>

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
          Get Medical Care in 4 Simple Steps
        </h2>

        {/* Subtext */}
        <p className="text-gray-600 max-w-2xl mx-auto mb-14">
          Designed for simplicity — no technical knowledge required. Start your
          consultation in just a few minutes.
        </p>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* Step 1 */}
          <div className="group backdrop-blur-lg bg-white/70 border border-white/30 rounded-2xl p-8 shadow-md hover:shadow-xl transition transform hover:-translate-y-1">
            <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 font-bold">
              1
            </div>
            <UserPlus
              className="mx-auto text-blue-600 mb-4 group-hover:scale-110 transition"
              size={32}
            />
            <h3 className="font-semibold text-gray-800 mb-2">Register</h3>
            <p className="text-sm text-gray-600">
              Quick sign-up with phone verification in under 2 minutes.
            </p>
          </div>

          {/* Step 2 */}
          <div className="group backdrop-blur-lg bg-white/70 border border-white/30 rounded-2xl p-8 shadow-md hover:shadow-xl transition transform hover:-translate-y-1">
            <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full bg-emerald-100 text-emerald-600 font-bold">
              2
            </div>
            <Search
              className="mx-auto text-emerald-500 mb-4 group-hover:scale-110 transition"
              size={32}
            />
            <h3 className="font-semibold text-gray-800 mb-2">Find a Doctor</h3>
            <p className="text-sm text-gray-600">
              Browse by specialty, location, language, and ratings.
            </p>
          </div>

          {/* Step 3 */}
          <div className="group backdrop-blur-lg bg-white/70 border border-white/30 rounded-2xl p-8 shadow-md hover:shadow-xl transition transform hover:-translate-y-1">
            <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full bg-purple-100 text-purple-600 font-bold">
              3
            </div>
            <CreditCard
              className="mx-auto text-purple-500 mb-4 group-hover:scale-110 transition"
              size={32}
            />
            <h3 className="font-semibold text-gray-800 mb-2">Book & Pay</h3>
            <p className="text-sm text-gray-600">
              Choose a time slot and complete secure online payment.
            </p>
          </div>

          {/* Step 4 */}
          <div className="group backdrop-blur-lg bg-white/70 border border-white/30 rounded-2xl p-8 shadow-md hover:shadow-xl transition transform hover:-translate-y-1">
            <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full bg-orange-100 text-orange-600 font-bold">
              4
            </div>
            <Video
              className="mx-auto text-orange-500 mb-4 group-hover:scale-110 transition"
              size={32}
            />
            <h3 className="font-semibold text-gray-800 mb-2">Consult</h3>
            <p className="text-sm text-gray-600">
              Video call, chat, share files, and receive prescriptions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
