function ProjectCard({ title, description, tags }) {
  return (
    <>
      <div className="bg-[#172027] p-4 rounded-xl border border-slate-800 space-y-2 flex-1">
        <h4 className="font-semibold">{title}</h4>
        <p className="text-sm text-[#4cc3ad]">{description}</p>

        <div className="flex gap-2">
          {tags.map((tag) => (
            <span className="text-[#4cc3ad] bg-[#4cc3ad]/15 rounded-sm text-xs font-semibold px-2 py-1">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

export default ProjectCard;
