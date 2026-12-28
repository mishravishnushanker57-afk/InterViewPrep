
import React from "react";

function MinimalTemplate({ data }) {
  const hasItems = (items, fields) =>
    items?.some(item => fields.some(field => item[field]));

  const Section = ({ title, children }) => (
    <section className="mb-4">
      <h2 className="mb-2 text-sm font-bold uppercase tracking-widest">
        {title}
      </h2>
      <div className="border-t border-gray-400 pt-2">
        {children}
      </div>
    </section>
  );

  return (
    <div className="mx-auto min-h-[297mm] w-full max-w-[210mm] bg-white px-10 py-9 text-gray-900 shadow-lg">

      {/* HEADER */}
      <header className="mb-6">
        {data.name && (
          <h1 className="text-3xl font-extrabold tracking-tight">
            {data.name}
          </h1>
        )}

        <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-600">
          {[data.email, data.phone, data.location]
            .filter(Boolean)
            .map((value, index) => (
              <span key={index}>{value}</span>
            ))}
        </div>

        <div className="mt-1 flex flex-wrap gap-3 text-xs">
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

      {/* SUMMARY */}
      {data.summary && (
        <Section title="Summary">
          <p className="text-xs leading-relaxed">{data.summary}</p>
        </Section>
      )}

      {/* SKILLS */}
      {data.skills && (
        <Section title="Technical Skills">
          <p className="text-xs leading-relaxed">{data.skills}</p>
        </Section>
      )}

      {/* PROJECTS */}
      {hasItems(data.projects, ["title", "description"]) && (
        <Section title="Selected Projects">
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
                  <p className="text-xs italic text-gray-600">
                    {item.technologies}
                  </p>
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

      {/* EXPERIENCE */}
      {hasItems(data.experience, ["role", "company"]) && (
        <Section title="Experience">
          {data.experience
            .filter(item => item.role || item.company)
            .map((item, index) => (
              <div key={index} className="mb-3">
                <h3 className="text-xs font-bold">{item.role}</h3>
                <div className="flex flex-wrap justify-between gap-1 text-xs">
                  <span>{item.company}</span>
                  <span className="text-gray-500">
                    {item.startDate} {item.endDate && `- ${item.endDate}`}
                  </span>
                </div>
                {item.description && (
               <p className="mt-1 whitespace-pre-line text-xs leading-relaxed">
               {item.description}
             </p>
                )}
              </div>
            ))}
        </Section>
      )}

      {/* EDUCATION */}
      {hasItems(data.education, ["degree", "institution"]) && (
        <Section title="Education">
          {data.education
            .filter(item => item.degree || item.institution)
            .map((item, index) => (
              <div key={index} className="mb-3">
                <h3 className="text-xs font-bold">{item.institution}</h3>
                <p className="text-xs">
                  {item.degree} {item.field && `in ${item.field}`}
                </p>
                <p className="text-xs text-gray-500">
                  {item.startYear} {item.endYear && `- ${item.endYear}`}
                </p>
                {item.grade && (
                  <p className="text-xs">Grade: {item.grade}</p>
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
                  <p className="text-xs text-gray-500">{item.date}</p>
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

export default MinimalTemplate;
