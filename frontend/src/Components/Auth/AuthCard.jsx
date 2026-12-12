export default function AuthCard({ title, subtitle, children, footer, welcomeTitle = "Welcome to CareerConnect", welcomeText = "Find opportunities, apply with your resume, and keep every application in one place." }) {
  return (
    <div className="flex min-h-[calc(100vh-38px)] items-center justify-center bg-[#f3f7fd] px-4 py-7 sm:px-6">
      <div className="grid w-full max-w-[820px] overflow-hidden rounded-lg border border-[#e4ebf5] bg-white shadow-sm md:min-h-[328px] md:grid-cols-[36%_64%]">
        <aside className="flex flex-col bg-[#0d2747] p-6 text-white sm:p-8">
          <a href="/" className="flex items-center gap-2 text-sm font-bold">
            <span className="h-4 w-4 rounded-[4px] bg-[#8fb8ff]" />CareerConnect
          </a>
          <div className="my-auto py-7">
            <h2 className="text-xl font-bold leading-tight">{welcomeTitle}</h2>
            <p className="mt-2 max-w-[220px] text-xs leading-relaxed text-slate-300">{welcomeText}</p>
          </div>
        </aside>
        <section className="px-6 py-6 sm:px-9 sm:py-7">
          <h1 className="text-lg font-bold leading-6 text-slate-900">{title}</h1>
          <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>
          <div className="mt-4">{children}</div>
          {footer && <p className="mt-4 text-center text-xs text-slate-500">{footer}</p>}
        </section>
      </div>
    </div>
  );
}
