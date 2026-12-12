const SkillCard = ({ icon: Icon, title, desc }) => (
  <div className="rounded-2xl border border-white/10 bg-zinc-900/30 p-7 transition-all duration-300 hover:border-primary/40 hover:bg-zinc-900/50 group">
    <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
      <Icon
        size={22}
        className="group-hover:scale-110 transition-transform duration-300"
      />
    </div>
    <h3 className="mb-2 text-lg font-semibold text-white">{title}</h3>
    <p className="text-sm text-zinc-400 leading-relaxed">{desc}</p>
  </div>
);

export default SkillCard;
