
import React from "react";

function SatvilTemplate({ data }) {
  const hasItems = (items, fields) =>
    items?.some(item => fields.some(field => item[field]));

  const Section = ({ title, children }) => (
    <section className="mb-4">
      <h2 className="mb-2 border-b border-black pb-1 text-sm font-bold uppercase">
        {title}
      </h2>
      {children}
    </section>
  );

  return (
    <div className="mx-auto min-h-[297mm] w-full max-w-[210mm] bg-white px-9 py-8 font-serif text-gray-900 shadow-lg">

      {/* HEADER */}
      <header className="mb-5 text-center">
        {data.name && (
          <h1 className="text-2xl font-bold uppercase tracking-wide">
            {data.name}
          </h1>
        )}

        <div className="mt-2 flex flex-wrap justify-center gap-x-3 gap-y-1 text-xs">
          {[data.email, data.phone, data.location]
            .filter(Boolean)
            .map((value, index) => (
              <span key={index}>{value}</span>
            ))}
        </div>

        <div className="mt-1 flex flex-wrap justify-center gap-4 text-xs">
          {data.linkedin && (
            <a href={data.linkedin} className="underline">LinkedIn</a>
          )}
          {data.github && (
            <a href={data.github} className="underline">GitHub</a>
          )}
        </div>
      </header>

      {/* SUMMARY */}
      {data.summary && (
        <Section title="Profile">
          <p className="text-xs leading-relaxed">{data.summary}</p>
        </Section>
      )}

      {/* EDUCATION */}
      {hasItems(data.education, ["degree", "institution"]) && (
        <Section title="Education">
          {data.education
            .filter(item => item.degree || item.institution)
            .map((item, index) => (
              <div key={index} className="mb-3">
                <div className="flex flex-wrap justify-between gap-1">
                  <h3 className="text-xs font-bold">{item.institution}</h3>
                  <span className="text-xs">
                    {item.startYear} {item.endYear && `- ${item.endYear}`}
                  </span>
                </div>
                <p className="text-xs">
                  {item.degree} {item.field && `in ${item.field}`}
                </p>
                {item.grade && (
                  <p className="text-xs">Grade: {item.grade}</p>
                )}
              </div>
            ))}
        </Section>
      )}

      {/* SKILLS */}
      {data.skills && (
        <Section title="Technical Skills">
          <p className="text-xs leading-relaxed">{data.skills}</p>
        </Section>
      )}

      {/* EXPERIENCE */}
      {hasItems(data.experience, ["role", "company"]) && (
        <Section title="Experience">
          {data.experience
            .filter(item => item.role || item.company)
            .map((item, index) => (
              <div key={index} className="mb-3">
                <div className="flex flex-wrap justify-between gap-1">
                  <h3 className="text-xs font-bold">{item.role}</h3>
                  <span className="text-xs">
                    {item.startDate} {item.endDate && `- ${item.endDate}`}
                  </span>
                </div>
                <p className="text-xs italic">{item.company}</p>
                {item.description && (
           <p className="mt-1 whitespace-pre-line text-xs leading-relaxed">
           {item.description}
         </p>
                )}
              </div>
            ))}
        </Section>
      )}

      {/* PROJECTS */}
      {hasItems(data.projects, ["title", "description"]) && (
        <Section title="Projects">
          {data.projects
            .filter(item => item.title || item.description)
            .map((item, index) => (
              <div key={index} className="mb-3">
                <div className="flex flex-wrap justify-between gap-1">
                  <h3 className="text-xs font-bold">{item.title}</h3>
                  {item.link && (
                    <span className="text-xs underline">{item.link}</span>
                  )}
                </div>
                {item.technologies && (
                  <p className="text-xs italic">{item.technologies}</p>
                )}
                {item.description && (
                 <p className="mt-1 whitespace-pre-line text-xs leading-relaxed">
                 {item.description}
               </p>
                )}
              </div>
            ))}
        </Section>
      )}

      {/* ACHIEVEMENTS */}
      {hasItems(data.achievements, ["title", "issuer", "description"]) && (
        <Section title="Achievements & Coding Profiles">
          {data.achievements
            .filter(item => item.title || item.issuer || item.description)
            .map((item, index) => (
              <div key={index} className="mb-2">
                <h3 className="text-xs font-bold">{item.title}</h3>
                {item.issuer && (
                  <p className="text-xs">{item.issuer}</p>
                )}
                {item.date && (
                  <p className="text-xs">{item.date}</p>
                )}
                {item.description && (
                <p className="mt-1 whitespace-pre-line text-xs leading-relaxed">
                {item.description}
              </p>
                )}
              </div>
            ))}
        </Section>
      )}

    </div>
  );
}

export default SatvilTemplate;
