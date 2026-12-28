
import React from "react";

function Template1({ data }) {
  const hasAchievements = data.achievements?.some(
    (item) => item.title || item.issuer || item.description
  );

  return (
    <div className="mx-auto min-h-[297mm] w-full max-w-[210mm] bg-white p-8 text-black shadow-lg">

      {/* HEADER */}
      {(data.name || data.email || data.phone || data.location) && (
        <header className="mb-5 border-b-2 border-gray-800 pb-4 text-center">

          {data.name && (
            <h1 className="text-2xl font-bold uppercase tracking-wide">
              {data.name}
            </h1>
          )}

          <div className="mt-2 flex flex-wrap justify-center gap-x-3 text-xs">
            {[data.email, data.phone, data.location]
              .filter(Boolean)
              .map((item, index) => (
                <span key={index}>{item}</span>
              ))}
          </div>

          <div className="mt-2 flex flex-wrap justify-center gap-3 text-xs">
            {data.linkedin && (
              <a href={data.linkedin} className="underline">
                LinkedIn
              </a>
            )}

            {data.github && (
              <a href={data.github} className="underline">
                GitHub
              </a>
            )}
          </div>
        </header>
      )}

      {/* SUMMARY */}
      {data.summary && (
        <section className="mb-4">
          <h2 className="mb-2 border-b border-gray-400 pb-1 text-sm font-bold uppercase">
            Professional Summary
          </h2>
          <p className="whitespace-pre-line text-xs leading-relaxed">
  {data.summary}
</p>
        </section>
      )}

      {/* SKILLS */}
      {data.skills && (
        <section className="mb-4">
          <h2 className="mb-2 border-b border-gray-400 pb-1 text-sm font-bold uppercase">
            Technical Skills
          </h2>
          <p className="text-xs leading-relaxed">{data.skills}</p>
        </section>
      )}

      {/* EXPERIENCE */}
      {data.experience?.some(item => item.role || item.company) && (
        <section className="mb-4">
          <h2 className="mb-2 border-b border-gray-400 pb-1 text-sm font-bold uppercase">
            Experience
          </h2>

          {data.experience.filter(item => item.role || item.company).map((item, index) => (
            <div key={index} className="mb-3">
              <div className="flex justify-between gap-3 text-xs">
                <strong>{item.role}</strong>
                <span>{item.startDate} {item.endDate && `- ${item.endDate}`}</span>
              </div>

              <p className="text-xs">{item.company} {item.location && `| ${item.location}`}</p>

              {item.description && (
               <p className="mt-1 whitespace-pre-line text-xs leading-relaxed">
               {item.description}
             </p>
              )}
            </div>
          ))}
        </section>
      )}

      {/* PROJECTS */}
      {data.projects?.some(item => item.title || item.description) && (
        <section className="mb-4">
          <h2 className="mb-2 border-b border-gray-400 pb-1 text-sm font-bold uppercase">
            Projects
          </h2>

          {data.projects.filter(item => item.title || item.description).map((item, index) => (
            <div key={index} className="mb-3">
              <strong className="text-xs">{item.title}</strong>

              {item.technologies && (
                <p className="text-xs italic">{item.technologies}</p>
              )}

              {item.description && (
               <p className="mt-1 whitespace-pre-line text-xs leading-relaxed">
               {item.description}
             </p>
              )}

              {item.link && (
                <p className="text-xs underline">{item.link}</p>
              )}
            </div>
          ))}
        </section>
      )}

      {/* ACHIEVEMENTS */}
      {hasAchievements && (
        <section className="mb-4">
          <h2 className="mb-2 border-b border-gray-400 pb-1 text-sm font-bold uppercase">
            Achievements & Coding Profiles
          </h2>

          {data.achievements.filter(item =>
            item.title || item.issuer || item.description
          ).map((item, index) => (
            <div key={index} className="mb-2 text-xs">
              <div className="flex justify-between gap-3">
                <strong>{item.title}</strong>
                <span>{item.date}</span>
              </div>

              {item.issuer && <p>{item.issuer}</p>}

              {item.description && (
                <p className="mt-1 whitespace-pre-line text-xs leading-relaxed">
                {item.description}
              </p>
              )}
            </div>
          ))}
        </section>
      )}

      {/* EDUCATION */}
      {data.education?.some(item => item.degree || item.institution) && (
        <section className="mb-2">
          <h2 className="mb-2 border-b border-gray-400 pb-1 text-sm font-bold uppercase">
            Education
          </h2>

          {data.education.filter(item => item.degree || item.institution).map((item, index) => (
            <div key={index} className="mb-2">
              <div className="flex justify-between gap-3 text-xs">
                <strong>{item.degree} {item.field && `in ${item.field}`}</strong>
                <span>{item.startYear} {item.endYear && `- ${item.endYear}`}</span>
              </div>

              {item.institution && (
                <p className="text-xs">{item.institution}</p>
              )}

              {item.grade && (
                <p className="text-xs">{item.grade}</p>
              )}
            </div>
          ))}
        </section>
      )}

    </div>
  );
}

export default Template1;
