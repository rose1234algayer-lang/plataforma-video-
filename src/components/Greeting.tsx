export function Greeting() {
  return (
    <section id="greeting-section" className="pt-1 px-1">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-[20px] font-bold text-[#0F172A] tracking-tight flex items-center gap-1.5">
            Olá! <span className="text-[20px]">👋</span>
          </h2>
          <p className="text-[13px] text-slate-500 font-normal mt-0.5">
            Vamos continuar sua preparação?
          </p>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-[11px] font-semibold text-emerald-700">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>Plano Ativo</span>
        </div>
      </div>
    </section>
  );
}
