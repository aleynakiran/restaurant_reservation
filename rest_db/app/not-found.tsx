export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050505] text-white">
      <div className="text-center glass-effect rounded-2xl p-8 border-[#D4AF37]/30">
        <h2 className="text-2xl font-serif text-[#D4AF37] mb-4">404 - Page Not Found</h2>
        <p className="text-gray-400 mb-4">The page you're looking for doesn't exist.</p>
        <a 
          href="/"
          className="inline-block px-6 py-3 bg-[#D4AF37] text-[#050505] rounded-lg hover:bg-[#C5A059] font-semibold transition-colors"
        >
          Go Home
        </a>
      </div>
    </div>
  )
}

