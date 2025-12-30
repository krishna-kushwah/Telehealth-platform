import { Users, Activity, Stethoscope, Clock } from "lucide-react";

export default function Stats() {
  return (
    <section className="py-24 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {/* Doctors */}
          <div className="backdrop-blur-lg bg-white/70 border border-white/30 rounded-2xl p-8 shadow-md hover:shadow-xl transition">
            <Stethoscope className="mx-auto text-blue-600 mb-4" size={32} />
            <h3 className="text-3xl md:text-4xl font-bold text-gray-800">
              15K+
            </h3>
            <p className="text-gray-600 mt-2">Verified Doctors</p>
          </div>

          {/* Uptime */}
          <div className="backdrop-blur-lg bg-white/70 border border-white/30 rounded-2xl p-8 shadow-md hover:shadow-xl transition">
            <Activity className="mx-auto text-emerald-500 mb-4" size={32} />
            <h3 className="text-3xl md:text-4xl font-bold text-gray-800">
              99.9%
            </h3>
            <p className="text-gray-600 mt-2">Platform Uptime</p>
          </div>

          {/* Consultations */}
          <div className="backdrop-blur-lg bg-white/70 border border-white/30 rounded-2xl p-8 shadow-md hover:shadow-xl transition">
            <Users className="mx-auto text-purple-500 mb-4" size={32} />
            <h3 className="text-3xl md:text-4xl font-bold text-gray-800">
              50K+
            </h3>
            <p className="text-gray-600 mt-2">Consultations</p>
          </div>

          {/* Support */}
          <div className="backdrop-blur-lg bg-white/70 border border-white/30 rounded-2xl p-8 shadow-md hover:shadow-xl transition">
            <Clock className="mx-auto text-orange-500 mb-4" size={32} />
            <h3 className="text-3xl md:text-4xl font-bold text-gray-800">
              24/7
            </h3>
            <p className="text-gray-600 mt-2">Support</p>
          </div>
        </div>
      </div>
    </section>
  );
}
