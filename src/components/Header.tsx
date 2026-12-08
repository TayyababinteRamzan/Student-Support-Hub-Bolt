import { GraduationCap, LifeBuoy } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-teal-700 flex items-center justify-center">
            <GraduationCap className="h-6 w-6 text-white" aria-hidden />
          </div>
          <div>
            <h1 className="text-lg font-semibold leading-tight text-slate-900">
              Student Support Hub
            </h1>
            <p className="text-sm text-slate-500 leading-tight">
              AI-powered help for academics, wellbeing, and more
            </p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-teal-800">
          <LifeBuoy className="h-4 w-4" aria-hidden />
          <span className="text-sm font-medium">24/7 support</span>
        </div>
      </div>
    </header>
  );
}
