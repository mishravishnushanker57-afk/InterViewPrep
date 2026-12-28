
import React from "react";

function JakeTemplate({ data }) {
  const hasItems = (items, fields) =>
    items?.some(item => fields.some(field => item[field]));

  const Section = ({ title, children }) => (
    <section className="mb-4">
      <h2 className="mb-2 border-b border-black pb-1 text-sm font-bold uppercase tracking-wide">
        {title}
      </h2>
      {children}
    </section>
  );

  return (
    <div className="mx-auto min-h-[297mm] w-full max-w-[210mm] bg-white px-10 py-8 text-black shadow-lg">

      {/* HEADER */}
      <header className="mb-5 text-center">
        {data.name && (
          <h1 className="text-3xl font-bold tracking-tight">
            {data.name}
          </h1>
        )}

        <div className="mt-2 flex flex-wrap justify-center gap-x-2 text-xs">
          {[data.phone, data.email, data.location]
            .filter(Boolean)
            .map((value, index) => (
              <React.Fragment key={index}>
                {index > 0 && <span>|</span>}
                <span>{value}</span>
              </React.Fragment>
            ))}
        </div>

        <div className="mt-1 flex flex-wrap justify-center gap-x-3 text-xs">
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
        <p className="mt-1 whitespace-pre-line text-xs leading-relaxed">
  {data.summary}
</p>
        </Section>
      )}

      {/* EDUCATION */}
      {hasItems(data.education, ["degree", "institution"]) && (
        <Section title="Education">
          {data.education
            .filter(item => item.degree || item.institution)
            .map((item, index) => (
              <div key={index} className="mb-2">
                <div className="flex justify-between gap-3 text-xs">
                  <strong>
                    {item.institution}
                  </strong>
                  <span className="shrink-0">
                    {item.startYear} {item.endYear && `- ${item.endYear}`}
                  </span>
                </div>

                <div className="flex justify-between gap-3 text-xs">
                  <span>
                    {item.degree} {item.field && `in ${item.field}`}
                  </span>
                  <span>{item.grade}</span>
                </div>
              </div>
            ))}
        </Section>
      )}

      {/* SKILLS */}
      {data.skills && (
        <Section title="Technical Skills">
          <p className="text-xs leading-relaxed">
            {data.skills}
          </p>
        </Section>
      )}

      {/* EXPERIENCE */}
      {hasItems(data.experience, ["role", "company"]) && (
        <Section title="Experience">
          {data.experience
            .filter(item => item.role || item.company)
            .map((item, index) => (
              <div key={index} className="mb-3">
                <div className="flex justify-between gap-3 text-xs">
                  <strong>{item.company}</strong>
                  <span className="shrink-0">
                    {item.startDate} {item.endDate && `- ${item.endDate}`}
                  </span>
                </div>

                <p className="text-xs italic">{item.role}</p>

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
                <div className="flex flex-wrap justify-between gap-2 text-xs">
                  <strong>{item.title}</strong>
                  {item.link && (
                    <span className="underline">{item.link}</span>
                  )}
                </div>

                {item.technologies && (
                  <p className="text-xs italic">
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

      {/* ACHIEVEMENTS */}
      {hasItems(data.achievements, [
        "title", "issuer", "description"
      ]) && (
        <Section title="Achievements & Coding Profiles">
          {data.achievements
            .filter(item => item.title || item.issuer || item.description)
            .map((item, index) => (
              <div key={index} className="mb-2">
                <div className="flex justify-between gap-3 text-xs">
                  <strong>{item.title}</strong>
                  <span className="shrink-0">{item.date}</span>
                </div>

                {item.issuer && (
                  <p className="text-xs">{item.issuer}</p>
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

export default JakeTemplate;
