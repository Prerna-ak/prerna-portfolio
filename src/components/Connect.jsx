import { SiGmail } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";

function Connect() {
  return (
    <>
      <section id="contact" className="my-28 scroll-mt-20 px-4">
        <h2 className="font-bold text-2xl mb-4">Let's Connect</h2>

        <div className="bg-[#172027] p-4 rounded-xl border border-slate-800 flex-1 space-y-2">
          <p className="text-[#4cc3ad]">
            Open to internships and analyst roles where business thinking meets
            data.
          </p>

          <div className="text-2xl flex gap-3">
            <a
              href="mailto:archukumbhare27@gmail.com"
              className="hover:opacity-80 transition"
            >
              <SiGmail className="text-[#EA4335]" />
            </a>

            <a
              href="http://www.linkedin.com/in/prerna-kumbhare-pk30"
              target="_blank"
              className="hover:opacity-80 transition"
            >
              <FaLinkedin className="text-[#0A66C2]" />
            </a>

            <a
              href="https://github.com/dashboard"
              target="_blank"
              className="hover:opacity-80 transition"
            >
              <SiGithub className="text-[#FFFFFF]" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export default Connect;
