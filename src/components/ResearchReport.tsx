import { CheckCircle2, Circle, CircleAlert, CircleMinus, ExternalLink, Sparkles } from 'lucide-react';
import { AI_AREAS, PLATFORMS, READINESS_CHECKS, REFERENCES, VERDICT } from '../lib/research';

const STATUS_ICON = {
  pass: <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" aria-label="Pass" />,
  partial: <CircleMinus className="h-5 w-5 text-amber-500 shrink-0" aria-label="Partial" />,
  fail: <CircleAlert className="h-5 w-5 text-red-500 shrink-0" aria-label="Not yet" />,
};

export default function ResearchReport() {
  return (
    <div className="space-y-12 max-w-4xl">
      <section>
        <h2 className="text-2xl font-semibold tracking-tight mb-1">
          Research report: AI for Student Support Services
        </h2>
        <p className="text-slate-600 text-sm leading-relaxed">
          Part 1 asks for three areas where AI can assist students, the expected impact on
          experience and academic performance, a survey of free platforms that can build a
          full-stack system, and an evaluation of the prototype built here (Bolt.new + Supabase).
        </p>
      </section>

      <section aria-labelledby="areas-heading">
        <h3 id="areas-heading" className="text-lg font-semibold mb-4">
          Part 1 — Three areas where AI can assist students
        </h3>
        <div className="space-y-4">
          {AI_AREAS.map((area, i) => (
            <article key={area.title} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-8 w-8 rounded-lg bg-teal-700 text-white flex items-center justify-center text-sm font-semibold">
                  {i + 1}
                </span>
                <h4 className="font-semibold text-slate-900">{area.title}</h4>
              </div>
              <dl className="space-y-3 text-sm leading-relaxed">
                <div>
                  <dt className="font-medium text-slate-500 text-xs uppercase tracking-wide mb-0.5">The problem</dt>
                  <dd className="text-slate-700">{area.problem}</dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-500 text-xs uppercase tracking-wide mb-0.5">The AI improvement</dt>
                  <dd className="text-slate-700">{area.solution}</dd>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="rounded-lg bg-sky-50 border border-sky-100 p-3">
                    <dt className="font-medium text-sky-900 text-xs uppercase tracking-wide mb-0.5">
                      Impact on learning
                    </dt>
                    <dd className="text-sky-950">{area.learningImpact}</dd>
                  </div>
                  <div className="rounded-lg bg-emerald-50 border border-emerald-100 p-3">
                    <dt className="font-medium text-emerald-900 text-xs uppercase tracking-wide mb-0.5">
                      Impact on support
                    </dt>
                    <dd className="text-emerald-950">{area.supportImpact}</dd>
                  </div>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="impact-heading">
        <h3 id="impact-heading" className="text-lg font-semibold mb-3">
          Part 2 — Expected impact on student experience and academic performance
        </h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <h4 className="font-semibold text-slate-900 text-sm mb-2">Student experience</h4>
            <ul className="text-sm text-slate-700 space-y-2 list-disc pl-4 leading-relaxed">
              <li>Help is available 24/7, not just 9-to-5 — no more waiting days for a one-line answer.</li>
              <li>One front door for every kind of support instead of a maze of offices and forms.</li>
              <li>Immediate, judgment-free answers lower the barrier for students embarrassed to ask.</li>
              <li>Requests are acknowledged instantly with clear expectations for what happens next.</li>
            </ul>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <h4 className="font-semibold text-slate-900 text-sm mb-2">Academic performance</h4>
            <ul className="text-sm text-slate-700 space-y-2 list-disc pl-4 leading-relaxed">
              <li>Coursework blockers (tech, aid, enrollment) get resolved before they cost weeks of class.</li>
              <li>Personalized tutoring and unlimited practice improve mastery and assignment completion.</li>
              <li>Early-warning signals catch struggling students weeks before midterms, when intervention still works.</li>
              <li>Staff time shifts to high-value human contact, improving outcomes for the students who need it most.</li>
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="platforms-heading">
        <h3 id="platforms-heading" className="text-lg font-semibold mb-3">
          Part 3 — Platforms that can build a full-stack student support system for free
        </h3>
        <p className="text-sm text-slate-600 mb-4 leading-relaxed">
          Survey conducted with an AI research tool (web search) in December 2026. The
          Recommendation: <strong>Bolt.new for the app + Supabase for the backend</strong> — both
          have genuinely free tiers, and this prototype was built with exactly that pairing.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-600 text-xs uppercase tracking-wide">
              <tr>
                <th scope="col" className="px-4 py-3">Platform</th>
                <th scope="col" className="px-4 py-3">Free tier</th>
                <th scope="col" className="px-4 py-3">Strengths</th>
                <th scope="col" className="px-4 py-3">Limitations</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {PLATFORMS.map((p) => (
                <tr key={p.name} className={p.verdict === 'chosen' ? 'bg-teal-50/50' : ''}>
                  <td className="px-4 py-3 align-top">
                    <div className="font-medium text-slate-900 flex items-center gap-1.5">
                      {p.name}
                      {p.verdict === 'chosen' && (
                        <Sparkles className="h-3.5 w-3.5 text-teal-600" aria-label="Used for this prototype" />
                      )}
                    </div>
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-xs text-teal-700 hover:underline inline-flex items-center gap-1 mt-0.5"
                      aria-label={`Source: ${p.name} official site (opens in a new tab)`}
                    >
                      Official source
                      <ExternalLink className="h-3 w-3" aria-hidden />
                    </a>
                  </td>
                  <td className="px-4 py-3 align-top text-slate-600">{p.freeTier}</td>
                  <td className="px-4 py-3 align-top text-slate-600">{p.strengths}</td>
                  <td className="px-4 py-3 align-top text-slate-600">{p.limitations}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="eval-heading">
        <h3 id="eval-heading" className="text-lg font-semibold mb-3">
          Part 4 — Is this prototype ready for students to use?
        </h3>
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm divide-y divide-slate-100">
          {READINESS_CHECKS.map((c) => (
            <div key={c.dimension} className="p-5 flex gap-3">
              {STATUS_ICON[c.status]}
              <div>
                <p className="font-medium text-slate-900 text-sm">{c.dimension}</p>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">{c.finding}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-2xl border border-teal-200 bg-teal-50 p-5">
          <p className="font-semibold text-teal-900">{VERDICT.headline}</p>
          <p className="text-sm text-teal-950 mt-2 leading-relaxed">{VERDICT.body}</p>
        </div>
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-600 leading-relaxed">
          <strong className="text-slate-900">Submission note.</strong> This project has not been
          uploaded to GitHub yet. To complete the submission: create a new repository on
          github.com, upload all project files, make the repository public, and submit the
          repository link. The README documents the stack and setup steps.
        </div>
      </section>

      <section aria-labelledby="references-heading">
        <h3 id="references-heading" className="text-lg font-semibold mb-3">References</h3>
        <ul className="space-y-2">
          {REFERENCES.map((r) => (
            <li key={r.url} className="bg-white rounded-xl border border-slate-200 p-4 text-sm">
              <a
                href={r.url}
                target="_blank"
                rel="noreferrer noopener"
                className="font-medium text-teal-700 hover:underline inline-flex items-center gap-1"
              >
                {r.label}
                <ExternalLink className="h-3 w-3" aria-hidden />
              </a>
              <p className="text-slate-600 mt-1">{r.note}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
