function Journey() {
  const journeyData = [
    {
      id: 1,
      title: "MBA, Business Analytics",
      subtitle: "Mittal School of Business, Lovely Professional University",
    },
    {
      id: 2,
      title: "Frontend Development",
      subtitle: "React, JavaScript, HTML, CSS, Tailwind CSS",
    },
    {
      id: 3,
      title: "B.E., Electronics & Telecommunication Engineering",
      subtitle: "Analytical and technical foundation",
    },
  ];

  return (
    <section id="journey" className="bg-[#11161d] my-28 scroll-mt-20 px-4">
      <h2 className="font-bold text-2xl mb-4">Journey</h2>

      {/* Vertical Line (border-l-2) */}
      <div className="relative border-l-2 border-slate-700 ml-3 space-y-8">
        {journeyData.map((item) => (
          <div key={item.id} className="relative pl-6">
            {/* Green/Teal Dot */}
            <span className="absolute -left-1.75 top-1.5 w-3 h-3 rounded-full bg-[#4cc3ad]"></span>

            {/* Content */}
            <h3 className="font-bold text-[16px]">{item.title}</h3>
            <p className="text-[#4cc3ad] text-sm mt-1">{item.subtitle}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
export default Journey;
