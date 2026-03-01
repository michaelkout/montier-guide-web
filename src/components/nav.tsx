"use client";

interface NavProps {
  onChatOpen: () => void;
}

export function Nav({ onChatOpen }: NavProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 backdrop-blur-xl bg-[#0A0A0A]/80 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="/" className="text-xl font-bold tracking-tight">
          montier<span className="text-white">.</span>{" "}
          <span className="font-light text-[#A1A1AA]">guide</span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm text-[#A1A1AA]">
          <a href="/cities" className="hover:text-white transition-colors">
            Cities
          </a>
          <a href="/articles" className="hover:text-white transition-colors">
            Editorial
          </a>
          <a
            href="/how-it-works"
            className="hover:text-white transition-colors"
          >
            How it works
          </a>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={onChatOpen}
            className="text-sm text-[#A1A1AA] hover:text-white transition-colors hidden sm:block"
          >
            Talk to Monti
          </button>
          <a
            href="/login"
            className="text-sm px-4 py-2 rounded-full bg-white text-black font-medium hover:bg-white/90 transition-colors"
          >
            Sign in
          </a>
        </div>
      </div>
    </nav>
  );
}
