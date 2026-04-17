"use client";

import { resumeData } from "@/lib/resume-data";

export default function ResumePage() {
  const { basics, experience, education, skills, certifications, achievements } = resumeData;

  const allSkills = [
    ...skills.chromatography,
    ...skills.spectroscopy,
    ...skills.particleAnalysis,
    ...skills.assays,
    ...skills.molecular,
    ...skills.regulatory,
    ...skills.biology,
    ...skills.software,
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900 p-8 max-w-4xl mx-auto print:p-4">
      <style>{`@media print { body { background: white; color: black; } }`}</style>

      {/* Header */}
      <div className="border-b-2 border-blue-600 pb-6 mb-8">
        <h1 className="text-4xl font-black text-gray-900">{basics.name}</h1>
        <p className="text-xl text-blue-600 font-semibold mt-1">{basics.title} · {basics.currentOrg}</p>
        <p className="text-gray-500 mt-1">{basics.location}</p>
        <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-600">
          <a href={`mailto:${basics.email}`} className="text-blue-600">{basics.email}</a>
          <a href={basics.linkedin} className="text-blue-600">{basics.linkedin}</a>
        </div>
      </div>

      {/* Summary */}
      <section className="mb-8">
        <h2 className="text-lg font-black uppercase tracking-wide text-gray-400 mb-3">Summary</h2>
        <p className="text-gray-700 leading-relaxed">{basics.summary}</p>
      </section>

      {/* Experience */}
      <section className="mb-8">
        <h2 className="text-lg font-black uppercase tracking-wide text-gray-400 mb-4">Experience</h2>
        <div className="space-y-6">
          {experience.map((job, i) => (
            <div key={i} className="border-l-2 border-blue-200 pl-4">
              <h3 className="font-bold text-lg text-gray-900">{job.role}</h3>
              <p className="text-blue-600 font-semibold">{job.company}</p>
              <p className="text-gray-500 text-sm mb-3">{job.dates} · {job.location}</p>
              <ul className="space-y-1.5">
                {job.bullets.map((bullet, j) => (
                  <li key={j} className="text-sm text-gray-700 flex gap-2">
                    <span className="text-blue-500 flex-shrink-0">•</span>
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="mb-8">
        <h2 className="text-lg font-black uppercase tracking-wide text-gray-400 mb-4">Education</h2>
        <div className="space-y-3">
          {education.map((edu, i) => (
            <div key={i}>
              <h3 className="font-bold text-gray-900">{edu.institution}</h3>
              <p className="text-blue-600 text-sm">{edu.degree}</p>
              <p className="text-gray-500 text-sm">{edu.dates}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="mb-8">
        <h2 className="text-lg font-black uppercase tracking-wide text-gray-400 mb-3">Skills</h2>
        <div className="flex flex-wrap gap-2">
          {allSkills.map((skill, i) => (
            <span key={i} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-md text-sm border border-blue-100">
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="mb-8">
        <h2 className="text-lg font-black uppercase tracking-wide text-gray-400 mb-3">Certifications</h2>
        <ul className="space-y-1">
          {certifications.map((cert, i) => (
            <li key={i} className="text-sm text-gray-700">• {cert.name}</li>
          ))}
        </ul>
      </section>

      {/* Awards */}
      <section>
        <h2 className="text-lg font-black uppercase tracking-wide text-gray-400 mb-3">Honors & Awards</h2>
        <ul className="space-y-1">
          {achievements.filter(a => a.type === "award" || a.type === "scholarship").map((a, i) => (
            <li key={i} className="text-sm text-gray-700">• {a.title} {a.year ? `(${a.year})` : ""} — {a.context}</li>
          ))}
        </ul>
      </section>

      {/* Print button */}
      <div className="mt-10 print:hidden">
        <button
          onClick={() => window.print()}
          className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-500 transition-all"
        >
          Print / Save as PDF
        </button>
        <a href="/" className="ml-4 px-6 py-3 text-blue-600 font-semibold hover:underline">
          ← Back to Portfolio
        </a>
      </div>
    </div>
  );
}
