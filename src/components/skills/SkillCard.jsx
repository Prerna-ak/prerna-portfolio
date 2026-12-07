function SkillCard({ title, data, description }) {
  return (
    <>
      <div className="bg-[#172027] p-4 rounded-xl border border-slate-800 flex-1">
        <h4 className="font-bold mb-3 text-lg">{title}</h4>

        {data &&
          data.map((data) => (
            <div key={data.id} className="space-y-1.5 my-4">
              <div className="flex justify-between items-center text-sm">
                <p>{data.title}</p>
                <span>{data.percentage}</span>
              </div>

              <div className="h-2 rounded-xl bg-[#26333c]">
                <div
                  style={{ width: `${data.percentage}` }}
                  className="h-2 rounded-xl bg-[#4cc3ad]"
                ></div>
              </div>
            </div>
          ))}

        {description && <p className="text-sm text-[#4cc3ad]">{description}</p>}
      </div>
    </>
  );
}

export default SkillCard;
