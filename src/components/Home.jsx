import profile from "../assets/profile.png";

function Home() {
  return (
    <>
      <section className="my-28 px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="w-full md:w-3/5 space-y-6">
            <p className="text-xs font-bold text-[#4cc3ad] bg-[#4cc3ad]/15 w-fit px-3.5 py-1.5 rounded-full">
              MBA · Business Analytics
            </p>

            <h1 className="font-bold text-5xl">
              Turning data into{" "}
              <span className="text-[#4cc3ad]">decisions</span>.
            </h1>

            <p className="text-[#4cc3ad] leading-relaxed text-lg">
              I’m Prerna Kumbhare, an MBA candidate at the Mittal School of
              Business, Lovely Professional University. With an engineering
              foundation in Electronics &amp; Telecommunication and hands-on
              frontend development, I build analytics that people can actually
              understand and act on.
            </p>

            <div className="flex items-center gap-4">
              <a
                href="#projects"
                className="bg-[#4cc3ad] py-3 px-6 text-black rounded-lg font-semibold text-sm"
              >
                View projects
              </a>
              <a
                href="#contact"
                className="border border-[#4cc3ad] py-3 px-6 text-[#4cc3ad] rounded-lg font-semibold text-sm"
              >
                Get in touch
              </a>
            </div>
          </div>

          <div className="w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 shrink-0 rounded-full bg-[#4cc3ad] p-1.5 overflow-hidden flex items-center justify-center">
            <img
              src={profile}
              alt="Prerna Kumbhare"
              className="w-full h-full object-cover object-top rounded-full"
            />
          </div>
        </div>

        <div className="flex gap-3 mt-7 flex-col sm:flex-row">
          <div className="text-[#4cc3ad] bg-[#172027] border border-slate-800 p-5 space-y-2 flex-1 rounded-xl">
            <p className="font-bold text-2xl">B.E.</p>
            <p className="text-[13px]">Electronics & Telecom</p>
          </div>

          <div className="text-[#4cc3ad] bg-[#172027] border border-slate-800 p-5 flex-1  space-y-2 rounded-xl">
            <p className="font-bold text-2xl">MBA</p>
            <p className="text-[13px]">Business Analytics, LPU</p>
          </div>

          <div className="text-[#4cc3ad] bg-[#172027] border border-slate-800 p-5 flex-1  space-y-2 rounded-xl">
            <p className="font-bold text-2xl">React</p>
            <p className="text-[13px]">Dashboards & UI</p>
          </div>

          <div className="text-[#4cc3ad] bg-[#172027] border border-slate-800 p-5 flex-1  space-y-2 rounded-xl">
            <p className="font-bold text-2xl">2</p>
            <p className="text-[13px]">Marketing projects</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
