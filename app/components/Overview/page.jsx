// export default function Overview() {
//   return (
//     <section className="py-20 bg-white">
//       <div className="max-w-4xl mx-auto px-6 text-center">
//         <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
//           Platform Overview
//         </h2>

//         <p className="text-lg text-gray-600 leading-relaxed">
//           Our telehealth platform connects patients with licensed doctors
//           through secure video and chat consultations, digital prescriptions,
//           and real-time healthcare support — making quality healthcare
//           accessible anytime, anywhere.
//         </p>
//       </div>
//     </section>
//   );
// }
export default function Overview() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <span className="inline-block mb-4 px-4 py-1 text-sm font-semibold text-blue-600 bg-blue-100 rounded-full">
          Platform Overview
        </span>

        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 leading-tight">
          Smart, Secure & Reliable <br className="hidden md:block" />
          Telehealth Experience
        </h2>

        <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
          Our telehealth platform connects patients with
          <span className="font-semibold text-gray-800">
            {" "}
            licensed doctors{" "}
          </span>
          through secure video and chat consultations,
          <span className="font-semibold text-gray-800">
            {" "}
            digital prescriptions
          </span>
          , and real-time healthcare support — making quality healthcare
          <span className="font-semibold text-blue-600">
            {" "}
            accessible anytime, anywhere
          </span>
          .
        </p>
      </div>
    </section>
  );
}
