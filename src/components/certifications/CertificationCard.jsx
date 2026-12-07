function CertificationCard({ title, description }) {
  return (
    <>
      <div className="bg-[#172027] p-4 rounded-xl border border-slate-800 space-y-2 flex-1">
        <h4 className="font-semibold">{title}</h4>

        {description && <p className="text-sm text-[#4cc3ad]">{description}</p>}
      </div>
    </>
  );
}

export default CertificationCard;
