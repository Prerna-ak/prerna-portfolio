import ProjectCard from "./projects/ProjectCard";

function Projects() {
  return (
    <>
      <section id="projects" className="my-28 scroll-mt-20 px-4">
        <h2 className="font-bold text-2xl mb-4">Projects</h2>

        <div className="flex gap-4 flex-col sm:flex-row">
          <ProjectCard
            title="Anime Arc: Unbranded to Brand"
            description={
              <>
                Marketing project that took an unbranded product to a named
                brand. Created Anime Arc, a t-shirt line featuring anime
                characters, and generated{" "}
                <span className="font-bold">20K+ in revenue</span>.
              </>
            }
            tags={["Branding", "Marketing", "Product"]}
          />

          <ProjectCard
            title="Affiliate Marketing with Guppy Moms"
            description="Affiliate marketing project promoting Guppy Moms and driving referral sales through tracked partner links."
            tags={["Affiliate Marketing", "Digital Marketing"]}
          />
        </div>
      </section>
    </>
  );
}

export default Projects;
