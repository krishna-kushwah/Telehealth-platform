// import Image from "next/image";

// export default function Hero() {
//   return (
//     <section className="bg-gradient-to-r from-blue-600 to-blue-500 text-white py-24">
//       <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
//         {/* Left Content */}
//         <div>
//           <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
//             Healthcare at Your Fingertips
//           </h1>

//           <p className="text-lg md:text-xl text-blue-100 mb-10">
//             Consult certified doctors online anytime, anywhere
//           </p>

//           <div className="flex gap-4 flex-wrap">
//             <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition">
//               Book Appointment
//             </button>

//             <button className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition">
//               Talk to Doctor
//             </button>
//           </div>
//         </div>
//         <div className="flex justify-center">
//           <Image
//             src="/doctor.png"
//             alt="Online Doctor Consultation"
//             width={200}
//             height={200}
//             className="rounded-xl drop-shadow-lg"
//           />
//         </div>
//       </div>
//     </section>
//   );
// }
import "./hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>
          Your Health, <span>Our Priority</span>
        </h1>

        <p>
          Book online consultations with top doctors, manage medical records,
          and get prescriptions – all in one secure platform.
        </p>

        <div className="hero-buttons">
          <button className="btn primary">Book Appointment</button>
          <button className="btn secondary">Find Doctors</button>
        </div>
      </div>

      <div className="hero-image">
        <img src="/doctor.png" alt="Doctor" />
      </div>
    </section>
  );
}
