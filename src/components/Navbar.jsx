import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: "#projects", label: "Projects" },
    { href: "#skills", label: "Skills" },
    { href: "#certifications", label: "Certifications" },
    { href: "#journey", label: "Journey" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header className="border-b border-slate-800 py-4 fixed top-0 left-0 w-full bg-[#0f1519] z-50">
      <nav className="w-full max-w-4xl mx-auto px-4 flex items-center justify-between">
        <a href="#" className="font-semibold text-lg shrink-0">
          Prerna Kumbhare
        </a>

        <div className="hidden md:flex gap-5 items-center text-sm text-[#8997a1]">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-white hover:font-semibold transition"
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          className="md:hidden text-sm text-[#8997a1] hover:text-white border border-slate-700 px-3 py-1.5 rounded-md"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </nav>

      {menuOpen && (
        <div className="md:hidden border-t border-slate-800 bg-[#0f1519] px-4 py-4">
          <div className="flex flex-col gap-3 text-sm text-[#8997a1]">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-1 hover:text-white hover:font-semibold transition"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
