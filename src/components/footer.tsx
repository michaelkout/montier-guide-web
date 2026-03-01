export function Footer() {
  return (
    <footer className="border-t border-[#27272A] py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <p className="text-xs text-[#71717A] uppercase tracking-widest mb-4">
              Cities
            </p>
            <ul className="space-y-2 text-sm text-[#A1A1AA]">
              <li><a href="/cities/melbourne" className="hover:text-white transition-colors">Melbourne</a></li>
              <li><a href="/cities/sydney" className="hover:text-white transition-colors">Sydney</a></li>
              <li><a href="/cities/tokyo" className="hover:text-white transition-colors">Tokyo</a></li>
              <li><a href="/cities/new-york" className="hover:text-white transition-colors">New York</a></li>
              <li><a href="/cities/london" className="hover:text-white transition-colors">London</a></li>
              <li><a href="/cities/paris" className="hover:text-white transition-colors">Paris</a></li>
            </ul>
          </div>
          <div>
            <p className="text-xs text-[#71717A] uppercase tracking-widest mb-4">
              Guide
            </p>
            <ul className="space-y-2 text-sm text-[#A1A1AA]">
              <li><a href="/articles" className="hover:text-white transition-colors">Editorial</a></li>
              <li><a href="/how-it-works" className="hover:text-white transition-colors">How it works</a></li>
              <li><a href="/about" className="hover:text-white transition-colors">About</a></li>
            </ul>
          </div>
          <div>
            <p className="text-xs text-[#71717A] uppercase tracking-widest mb-4">
              For restaurants
            </p>
            <ul className="space-y-2 text-sm text-[#A1A1AA]">
              <li><a href="https://montier.ai" className="hover:text-white transition-colors">Montier platform</a></li>
              <li><a href="/claim" className="hover:text-white transition-colors">Claim your venue</a></li>
            </ul>
          </div>
          <div>
            <p className="text-xs text-[#71717A] uppercase tracking-widest mb-4">
              Legal
            </p>
            <ul className="space-y-2 text-sm text-[#A1A1AA]">
              <li><a href="/privacy" className="hover:text-white transition-colors">Privacy</a></li>
              <li><a href="/terms" className="hover:text-white transition-colors">Terms</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 border-t border-[#1A1A1A]">
          <p className="text-xl font-bold tracking-tight">
            montier<span className="text-white">.</span>{" "}
            <span className="font-light text-[#71717A]">guide</span>
          </p>
          <p className="text-xs text-[#52525B] mt-4 sm:mt-0">
            Montier Technologies 2026
          </p>
        </div>
      </div>
    </footer>
  );
}
