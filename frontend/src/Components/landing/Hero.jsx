import Container from "../layout/Container";

export default function Hero() {
  return (
    <>
      <Container className="pt-3">
        <section className="rounded-xl bg-[#0d2747] px-5 py-5 text-white sm:px-6 sm:py-5">
          <h1 className="max-w-xl text-xl font-extrabold leading-[1.15] tracking-tight sm:text-[22px]">Find the job that fits.<br />Hire the person who fits.</h1>
          <p className="mt-1 text-[10px] text-slate-300">Search openings across Nepal, apply with your resume, and track every application in one place.</p>
          <form className="mt-3 flex flex-wrap items-center gap-1 rounded-lg bg-white p-1 sm:flex-nowrap">
            <input aria-label="Job title or keyword" placeholder="Job title or keyword" className="min-w-28 flex-1 rounded px-2 py-2 text-[9px] text-slate-700 outline-none placeholder:text-slate-400" />
            <input aria-label="Location" placeholder="Location" className="min-w-20 flex-1 rounded px-2 py-2 text-[9px] text-slate-700 outline-none placeholder:text-slate-400" />
            <select aria-label="Category" defaultValue="" className="min-w-24 flex-1 rounded bg-white px-2 py-2 text-[9px] text-slate-500 outline-none">
              <option value="" disabled>All categories</option>
              <option>IT</option><option>Teaching</option><option>Health</option><option>Business</option><option>Design</option>
            </select>
            <button type="button" className="rounded bg-blue-600 px-4 py-2 text-[9px] font-semibold text-white hover:bg-blue-700">Search jobs</button>
          </form>
        </section>
      </Container>
    </>
  );
}
