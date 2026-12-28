
import React from "react";

function DeedyTemplate({ data }) {
  const hasItems = (items, fields) =>
    items?.some(item => fields.some(field => item[field]));

  const Heading = ({ children }) => (
    <h2 className="mb-2 border-b border-gray-500 pb-1 text-sm font-bold uppercase tracking-wider">
      {children}
    </h2>
  );

  return (
    <div className="mx-auto min-h-[297mm] w-full max-w-[210mm] bg-white p-8 text-black shadow-lg">

      {/* HEADER */}
      <header className="mb-6 border-b-2 border-black pb-4">
        {data.name && (
          <h1 className="text-3xl font-bold uppercase tracking-wide">
            {data.name}
          </h1>
        )}

        <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs">
          {[data.email, data.phone, data.location]
            .filter(Boolean)
            .map((value, index) => (
              <span key={index}>{value}</span>
            ))}
        </div>

        <div className="mt-2 flex flex-wrap gap-3 text-xs">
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

      {/* TWO COLUMNS */}
      <div className="grid grid-cols-[0.85fr_1.15fr] gap-6">

        {/* LEFT COLUMN */}
        <div className="space-y-5 border-r border-gray-300 pr-5">

          {/* EDUCATION */}
          {hasItems(data.education, ["degree", "institution"]) && (
            <section>
              <Heading>Education</Heading>

              {data.education
                .filter(item => item.degree || item.institution)
                .map((item, index) => (
                  <div key={index} className="mb-3">
                    <h3 className="text-xs font-bold">
                      {item.institution}
                    </h3>
                    <p className="text-xs">
                      {item.degree} {item.field && `in ${item.field}`}
                    </p>
                    <p className="text-xs text-gray-600">
                      {item.startYear} {item.endYear && `- ${item.endYear}`}
                    </p>
                    {item.grade && (
                      <p className="text-xs">{item.grade}</p>
                    )}
                  </div>
                ))}
            </section>
          )}

          {/* SKILLS */}
          {data.skills && (
            <section>
              <Heading>Technical Skills</Heading>
              <p className="text-xs leading-relaxed">
                {data.skills}
              </p>
            </section>
          )}

          {/* ACHIEVEMENTS */}
          {hasItems(data.achievements, [
            "title", "issuer", "description"
          ]) && (
            <section>
              <Heading>Achievements</Heading>

              {data.achievements
                .filter(item => item.title || item.issuer || item.description)
                .map((item, index) => (
                  <div key={index} className="mb-3">
                    <p className="text-xs font-bold">{item.title}</p>

                    {item.issuer && (
                      <p className="text-xs">{item.issuer}</p>
                    )}

                    {item.date && (
                      <p className="text-xs text-gray-500">{item.date}</p>
                    )}

                    {item.description && (
                      <p className="text-xs leading-relaxed">
                        {item.description}
                      </p>
                    )}
                  </div>
                ))}
            </section>
          )}

        </div>

        {/* RIGHT COLUMN */}
        <div className="space-y-5">

          {/* SUMMARY */}
          {data.summary && (
            <section>
              <Heading>Profile</Heading>
             <p className="mt-1 whitespace-pre-line text-xs leading-relaxed">
  {data.summary}
</p>
            </section>
          )}

          {/* EXPERIENCE */}
          {hasItems(data.experience, ["role", "company"]) && (
            <section>
              <Heading>Experience</Heading>

              {data.experience
                .filter(item => item.role || item.company)
                .map((item, index) => (
                  <div key={index} className="mb-4">
                    <h3 className="text-xs font-bold">{item.role}</h3>
                    <p className="text-xs">{item.company}</p>
                    <p className="text-xs text-gray-500">
                      {item.startDate} {item.endDate && `- ${item.endDate}`}
                    </p>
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
          {hasItems(data.projects, ["title", "description"]) && (
            <section>
              <Heading>Projects</Heading>

              {data.projects
                .filter(item => item.title || item.description)
                .map((item, index) => (
                  <div key={index} className="mb-4">
                    <h3 className="text-xs font-bold">{item.title}</h3>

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

                    {item.link && (
                      <p className="text-xs underline">{item.link}</p>
                    )}
                  </div>
                ))}
            </section>
          )}

        </div>
      </div>
    </div>
  );
}

export default DeedyTemplate;
