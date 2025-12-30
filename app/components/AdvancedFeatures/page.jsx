import { Cpu, FileText, AlertTriangle } from "lucide-react";

export default function AdvancedFeatures() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Section Badge */}
        <span className="inline-block mb-4 px-4 py-1 text-sm font-semibold text-blue-600 bg-blue-100 rounded-full">
          Advanced AI Features
        </span>

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
          AI-Powered Healthcare Innovation
        </h2>

        {/* Subtext */}
        <p className="text-gray-600 max-w-2xl mx-auto mb-14">
          Our platform uses cutting-edge AI technology to provide smarter,
          safer, and faster healthcare solutions.
        </p>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Symptom Checker */}
          <div className="group backdrop-blur-lg bg-white/70 border border-white/30 rounded-2xl p-8 shadow-md hover:shadow-xl transition transform hover:-translate-y-1">
            <Cpu
              className="mx-auto text-blue-600 mb-4 group-hover:scale-110 transition"
              size={32}
            />
            <h3 className="font-semibold text-gray-800 mb-2">
              Symptom Checker
            </h3>
            <p className="text-sm text-gray-600">
              Natural language input to instantly triage symptoms and assess
              risk.
            </p>
          </div>

          {/* Doctor AI Assistant */}
          <div className="group backdrop-blur-lg bg-white/70 border border-white/30 rounded-2xl p-8 shadow-md hover:shadow-xl transition transform hover:-translate-y-1">
            <FileText
              className="mx-auto text-emerald-500 mb-4 group-hover:scale-110 transition"
              size={32}
            />
            <h3 className="font-semibold text-gray-800 mb-2">
              Doctor AI Assistant
            </h3>
            <p className="text-sm text-gray-600">
              Provides case summaries and differential diagnosis suggestions.
            </p>
          </div>

          {/* Smart Alerts */}
          <div className="group backdrop-blur-lg bg-white/70 border border-white/30 rounded-2xl p-8 shadow-md hover:shadow-xl transition transform hover:-translate-y-1">
            <AlertTriangle
              className="mx-auto text-orange-500 mb-4 group-hover:scale-110 transition"
              size={32}
            />
            <h3 className="font-semibold text-gray-800 mb-2">Smart Alerts</h3>
            <p className="text-sm text-gray-600">
              Real-time drug interaction warnings and allergy alerts for safety.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
