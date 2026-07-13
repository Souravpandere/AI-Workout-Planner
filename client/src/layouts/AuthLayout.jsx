import { Dumbbell } from "lucide-react";

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center px-4 py-10 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-fade bg-grid opacity-40 pointer-events-none" />
      <div className="absolute top-[-10%] left-[10%] h-72 w-72 rounded-full bg-accent-blue/10 blur-3xl" />
      <div className="absolute bottom-[-10%] right-[10%] h-72 w-72 rounded-full bg-accent-cyan/10 blur-3xl" />

      <div className="relative w-full max-w-md">
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-accent-blue to-accent-cyan flex items-center justify-center shadow-glow">
            <Dumbbell size={22} className="text-bg" strokeWidth={2.5} />
          </div>
          <span className="font-extrabold text-xl tracking-tight text-text-primary">
            AI Workout Planner
          </span>
        </div>

        <div className="card p-8">
          <h1 className="text-2xl font-extrabold text-text-primary mb-1">{title}</h1>
          {subtitle && <p className="text-sm text-text-secondary mb-6">{subtitle}</p>}
          {children}
        </div>
      </div>
    </div>
  );
}
