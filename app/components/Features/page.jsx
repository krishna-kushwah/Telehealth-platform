import { Video, Clock, FileText, ShieldCheck } from "lucide-react";

export default function Features() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <span className="inline-block mb-4 px-4 py-1 text-sm font-semibold text-blue-600 bg-blue-100 rounded-full">
          Key Features
        </span>

        <h2 className="text-3xl md:text-4xl font-bold mb-14 text-gray-800">
          Everything You Need for Modern Healthcare
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* Video */}
          <div className="backdrop-blur-lg bg-white/70 border border-white/30 rounded-2xl p-8 shadow-md hover:shadow-xl transition">
            <Video className="mx-auto text-blue-600 mb-4" size={34} />
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Video & Chat Consultation
            </h3>
            <p className="text-gray-600 text-sm">
              Connect with certified doctors through secure video and chat.
            </p>
          </div>

          {/* Availability */}
          <div className="backdrop-blur-lg bg-white/70 border border-white/30 rounded-2xl p-8 shadow-md hover:shadow-xl transition">
            <Clock className="mx-auto text-emerald-500 mb-4" size={34} />
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              24/7 Doctor Availability
            </h3>
            <p className="text-gray-600 text-sm">
              Get medical help anytime, anywhere without waiting.
            </p>
          </div>

          {/* Prescriptions */}
          <div className="backdrop-blur-lg bg-white/70 border border-white/30 rounded-2xl p-8 shadow-md hover:shadow-xl transition">
            <FileText className="mx-auto text-purple-500 mb-4" size={34} />
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Digital Prescriptions
            </h3>
            <p className="text-gray-600 text-sm">
              Receive digitally signed prescriptions instantly.
            </p>
          </div>

          {/* Records */}
          <div className="backdrop-blur-lg bg-white/70 border border-white/30 rounded-2xl p-8 shadow-md hover:shadow-xl transition">
            <ShieldCheck className="mx-auto text-orange-500 mb-4" size={34} />
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Secure Medical Records
            </h3>
            <p className="text-gray-600 text-sm">
              All your medical data is encrypted and safely stored.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
