"use client";

export default function Footer() {
  return (
    <footer className="border-t border-gray-800 px-8 md:px-14 py-8 max-w-[1400px] mx-auto">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 border border-red-brand flex items-center justify-center">
            <span className="font-mono text-[9px] text-foreground">AM</span>
          </div>
          <span className="font-mono text-xs text-gray-500">
            © {new Date().getFullYear()} Amarendra Mishra
          </span>
        </div>

        <span className="font-mono text-[10px] tracking-[0.3em] text-gray-500 uppercase">
          Designed &amp; Built with care
        </span>

        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="font-mono text-xs tracking-widest text-gray-500 uppercase hover:text-red-brand transition-colors duration-300"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
