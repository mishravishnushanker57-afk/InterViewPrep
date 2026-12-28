
import React from "react";

function ModernTemplate({ data }) {
  const hasItems = (items, fields) =>
    items?.some(item => fields.some(field => item[field]));

  const Section = ({ title, children }) => (
    <section className="mb-5">
      <h2 className="mb-2 border-b-2 border-blue-900 pb-1 text-sm font-bold uppercase tracking-wider text-blue-900">
        {title}
      </h2>
      {children}
    </section>
  );

  return (
    <div className="mx-auto min-h-[297mm] w-full max-w-[210mm] bg-white p-9 text-gray-800 shadow-lg">

      {/* HEADER */}
      <header className="mb-7 border-l-4 border-blue-900 pl-5">
        {data.name && (
          <h1 className="text-3xl font-bold tracking-wide text-blue-950">
            {data.name}
          </h1>
        )}

        {data.summary && (
        <p className="mt-1 whitespace-pre-line text-xs leading-relaxed">
        {data.summary}
      </p>
        )}

        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600">
          {[data.email, data.phone, data.location]
            .filter(Boolean)
            .map((value, index) => (
              <span key={index}>{value}</span>
            ))}
        </div>

        <div className="mt-2 flex flex-wrap gap-4 text-xs text-blue-800">
          {data.linkedin && (
            <a href={data.linkedin} className="underline">LinkedIn</a>
          )}
          {data.github && (
            <a href={data.github} className="underline">GitHub</a>
          )}
        </div>
      </header>

      {/* SKILLS */}
      {data.skills && (
        <Section title="Technical Skills">
          <p className="text-xs leading-relaxed">{data.skills}</p>
        </Section>
      )}

      {/* EXPERIENCE */}
      {hasItems(data.experience, ["role", "company"]) && (
        <Section title="Professional Experience">
          {data.experience
            .filter(item => item.role || item.company)
            .map((item, index) => (
              <div key={index} className="mb-4">
                <div className="flex flex-wrap justify-between gap-1">
                  <h3 className="text-sm font-bold text-gray-900">
                    {item.role}
                  </h3>
                  <span className="text-xs text-gray-500">
                    {item.startDate} {item.endDate && `- ${item.endDate}`}
                  </span>
                </div>

                {item.company && (
                  <p className="text-xs font-semibold text-blue-800">
                    {item.company}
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

      {/* PROJECTS */}
      {hasItems(data.projects, ["title", "description"]) && (
        <Section title="Projects">
          {data.projects
            .filter(item => item.title || item.description)
            .map((item, index) => (
              <div key={index} className="mb-4">
                <h3 className="text-sm font-bold text-gray-900">
                  {item.title}
                </h3>

                {item.technologies && (
                  <p className="text-xs italic text-blue-800">
                    {item.technologies}
                  </p>
                )}

                {item.description && (
                <p className="mt-1 whitespace-pre-line text-xs leading-relaxed">
                {item.description}
              </p>
                )}

                {item.link && (
                  <p className="mt-1 text-xs text-blue-800 underline">
                    {item.link}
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
                <h3 className="text-sm font-bold">{item.degree}</h3>
                <p className="text-xs text-blue-800">{item.institution}</p>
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
              <div key={index} className="mb-3">
                <h3 className="text-xs font-bold">{item.title}</h3>
                {item.issuer && (
                  <p className="text-xs text-blue-800">{item.issuer}</p>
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

export default ModernTemplate;
