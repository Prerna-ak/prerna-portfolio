import SkillCard from "./skills/SkillCard";

function Skills() {
  return (
    <>
      <section id="skills" className="my-28 scroll-mt-20 px-4">
        <h2 className="font-bold text-2xl mb-4">Skills</h2>

        <div className="flex  gap-4 flex-col sm:flex-row">
          <SkillCard
            title="Analytics"
            data={[
              { id: 1, title: "Excel & Data Cleaning", percentage: "85%" },
              { id: 2, title: "Business Statistics", percentage: "80%" },
              { id: 3, title: "SQL", percentage: "70%" },
              { id: 4, title: "Power BI / Tableau", percentage: "70%" },
            ]}
          />
          <SkillCard
            title="Technical"
            data={[
              { id: 1, title: "JavaScript & React", percentage: "90%" },
              { id: 2, title: "HTML, CSS, Tailwind", percentage: "92%" },
              {
                id: 3,
                title: "Python Basics & Data Cleaning",
                percentage: "75%",
              },
              { id: 4, title: "Python Pandas", percentage: "70%" },
              { id: 5, title: "Data Visualization ", percentage: "75%" },
            ]}
          />
          <SkillCard
            title="Technical"
            description="Marketing Management · Financial Accounting · Data Storytelling · Problem Structuring · Stakeholder Communication"
          />
        </div>
      </section>
    </>
  );
}

export default Skills;
