'use client'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html>
      <body>
        <div className="min-h-screen flex items-center justify-center bg-[#050505] text-white p-4">
          <div className="text-center glass-effect rounded-2xl p-8 border-[#D4AF37]/30">
            <h2 className="text-2xl font-serif text-[#D4AF37] mb-4">Something went wrong!</h2>
            <p className="text-gray-400 mb-4">{error.message}</p>
            <button
              onClick={() => reset()}
              className="px-6 py-3 bg-[#D4AF37] text-[#050505] rounded-lg hover:bg-[#C5A059] font-semibold transition-colors"
            >
              Try again
            </button>
          </div>
        </div>
      </body>
    </html>
  )
}

