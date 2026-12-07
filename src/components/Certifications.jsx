import CertificationCard from "./certifications/CertificationCard";

function Certifications() {
  return (
    <>
      <section id="certifications" className="my-28 scroll-mt-20 px-4">
        <h2 className="font-bold text-2xl mb-4">Certifications</h2>

        <div className="flex gap-4 flex-col sm:flex-row">
          <CertificationCard
            title="LinkedIn Learning"
            description="Professional course certification."
          />

          <CertificationCard
            title="Artificial Intelligence Learning"
            description="Issued by EY."
          />
        </div>
      </section>
    </>
  );
}

export default Certifications;
