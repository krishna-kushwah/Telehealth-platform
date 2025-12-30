export default function Footer() {
  return (
    <footer className="py-10 bg-gradient-to-t from-white to-blue-50 border-t border-white/30">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Tagline */}
        <p className="text-gray-600 mb-4">
          Secure • Reliable • AI-Powered Healthcare
        </p>

        {/* Copyright */}
        <p className="text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} YourHealthPlatform. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
