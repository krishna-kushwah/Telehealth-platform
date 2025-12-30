import { User, Users } from "lucide-react";

export default function Testimonials() {
  return (
    <section className="py-24 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Section Badge */}
        <span className="inline-block mb-4 px-4 py-1 text-sm font-semibold text-blue-600 bg-blue-100 rounded-full">
          What Users Say
        </span>

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12">
          Trusted by Patients & Doctors
        </h2>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Patient Review 1 */}
          <div className="group backdrop-blur-lg bg-white/70 border border-white/30 rounded-2xl p-8 shadow-md hover:shadow-xl transition transform hover:-translate-y-1">
            <User className="mx-auto text-blue-600 mb-4" size={32} />
            <p className="text-gray-600 mb-4">
              "Fast service, excellent video quality. Consultations were smooth
              and easy."
            </p>
            <h3 className="font-semibold text-gray-800">Priya S.</h3>
            <span className="text-sm text-gray-500">Patient</span>
          </div>

          {/* Doctor Review */}
          <div className="group backdrop-blur-lg bg-white/70 border border-white/30 rounded-2xl p-8 shadow-md hover:shadow-xl transition transform hover:-translate-y-1">
            <Users className="mx-auto text-emerald-500 mb-4" size={32} />
            <p className="text-gray-600 mb-4">
              "Streamlined workflow and time-saving tools made consultations
              much more efficient."
            </p>
            <h3 className="font-semibold text-gray-800">Dr. Rajesh Kumar</h3>
            <span className="text-sm text-gray-500">Doctor</span>
          </div>

          {/* Patient Review 2 */}
          <div className="group backdrop-blur-lg bg-white/70 border border-white/30 rounded-2xl p-8 shadow-md hover:shadow-xl transition transform hover:-translate-y-1">
            <User className="mx-auto text-purple-500 mb-4" size={32} />
            <p className="text-gray-600 mb-4">
              "The symptom checker provided peace of mind before consulting a
              doctor."
            </p>
            <h3 className="font-semibold text-gray-800">Amit P.</h3>
            <span className="text-sm text-gray-500">Patient</span>
          </div>
        </div>
      </div>
    </section>
  );
}
