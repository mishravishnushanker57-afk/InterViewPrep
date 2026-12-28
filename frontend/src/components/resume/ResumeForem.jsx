
import React from "react";

function Input({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-gray-700">
        {label}
      </label>

      <input
        type={type}
        value={value || ""}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none transition focus:border-black"
      />
    </div>
  );
}

function TextArea({ label, value, onChange, placeholder }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-gray-700">
        {label}
      </label>

      <textarea
        value={value || ""}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        rows={4}
        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-black"
      />
    </div>
  );
}

function ResumeForem({ step, data, setData }) {
  const updateField = (field, value) => {
    setData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const addEntry = (field, newEntry) => {
    setData((prev) => ({
      ...prev,
      [field]: [...prev[field], newEntry],
    }));
  };

  const updateEntry = (field, index, key, value) => {
    setData((prev) => ({
      ...prev,
      [field]: prev[field].map((item, i) =>
        i === index ? { ...item, [key]: value } : item
      ),
    }));
  };

  const removeEntry = (field, index) => {
    setData((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }));
  };

  // STEP 1: Personal Information
  if (step === 1) {
    return (
      <div className="space-y-5">
        <Input label="Full Name" placeholder="John Doe"
          value={data.name}
          onChange={(v) => updateField("name", v)} />

        <Input label="Email" type="email" placeholder="john@gmail.com"
          value={data.email}
          onChange={(v) => updateField("email", v)} />

        <Input label="Phone" type="tel" placeholder="9876543210"
          value={data.phone}
          onChange={(v) => updateField("phone", v)} />

        <Input label="Location" placeholder="Lucknow, India"
          value={data.location}
          onChange={(v) => updateField("location", v)} />

        <Input label="LinkedIn URL" placeholder="https://linkedin.com/in/username"
          value={data.linkedin}
          onChange={(v) => updateField("linkedin", v)} />

        <Input label="GitHub URL" placeholder="https://github.com/username"
          value={data.github}
          onChange={(v) => updateField("github", v)} />
      </div>
    );
  }

  // STEP 2: Summary
  if (step === 2) {
    return (
      <div className="space-y-5">
        <TextArea
          label="Professional Summary"
          placeholder="Write a short introduction about yourself, your skills and career goals..."
          value={data.summary}
          onChange={(v) => updateField("summary", v)}
        />
      </div>
    );
  }

  // STEP 3: Skills
  if (step === 3) {
    return (
      <div className="space-y-5">
        <TextArea
          label="Your Skills"
          placeholder="React, JavaScript, Node.js, MongoDB, C++, Problem Solving..."
          value={data.skills}
          onChange={(v) => updateField("skills", v)}
        />
        <p className="text-xs text-gray-500">
          Separate your skills using commas.
        </p>
      </div>
    );
  }

  // STEP 4: Experience
  if (step === 4) {
    return (
      <div className="space-y-5">
        {data.experience.map((item, index) => (
          <div key={index} className="space-y-4 rounded-xl border p-5">
            <div className="flex justify-between">
              <h3 className="font-semibold">Experience {index + 1}</h3>
              <button
                type="button"
                onClick={() => removeEntry("experience", index)}
                className="text-sm text-red-500"
              >
                Remove
              </button>
            </div>

            {[
              ["role", "Job Title", "Software Developer"],
              ["company", "Company", "Company name"],
              ["location", "Location", "City, Country"],
              ["startDate", "Start Date", "2024"],
              ["endDate", "End Date", "Present"],
            ].map(([key, label, placeholder]) => (
              <Input
                key={key}
                label={label}
                placeholder={placeholder}
                value={item[key]}
                onChange={(v) => updateEntry("experience", index, key, v)}
              />
            ))}

            <TextArea
              label="Description"
              placeholder="Describe your responsibilities and achievements..."
              value={item.description}
              onChange={(v) => updateEntry("experience", index, "description", v)}
            />
          </div>
        ))}

        <button
          type="button"
          onClick={() => addEntry("experience", {
            role: "",
            company: "",
            location: "",
            startDate: "",
            endDate: "",
            description: "",
          })}
          className="w-full rounded-xl border-2 border-dashed border-gray-300 py-4 font-medium hover:border-black"
        >
          + Add Experience
        </button>
      </div>
    );
  }

  // STEP 5: Projects
  if (step === 5) {
    return (
      <div className="space-y-5">
        {data.projects.map((item, index) => (
          <div key={index} className="space-y-4 rounded-xl border p-5">
            <div className="flex justify-between">
              <h3 className="font-semibold">Project {index + 1}</h3>
              <button
                type="button"
                onClick={() => removeEntry("projects", index)}
                className="text-sm text-red-500"
              >
                Remove
              </button>
            </div>

            <Input label="Project Name" placeholder="AI Interview Platform"
              value={item.title}
              onChange={(v) => updateEntry("projects", index, "title", v)} />

            <Input label="Technologies Used" placeholder="React, Node.js, MongoDB"
              value={item.technologies}
              onChange={(v) => updateEntry("projects", index, "technologies", v)} />

            <Input label="Project Link" placeholder="https://github.com/username/project"
              value={item.link}
              onChange={(v) => updateEntry("projects", index, "link", v)} />

            <TextArea label="Project Description"
              placeholder="Explain what your project does..."
              value={item.description}
              onChange={(v) => updateEntry("projects", index, "description", v)} />
          </div>
        ))}

        <button
          type="button"
          onClick={() => addEntry("projects", {
            title: "",
            technologies: "",
            link: "",
            description: "",
          })}
          className="w-full rounded-xl border-2 border-dashed border-gray-300 py-4 font-medium hover:border-black"
        >
          + Add Project
        </button>
      </div>
    );
  }

  // STEP 6: Education
  if (step === 6) {
    return (
      <div className="space-y-5">
        {data.education.map((item, index) => (
          <div key={index} className="space-y-4 rounded-xl border p-5">
            <div className="flex justify-between">
              <h3 className="font-semibold">Education {index + 1}</h3>
              <button
                type="button"
                onClick={() => removeEntry("education", index)}
                className="text-sm text-red-500"
              >
                Remove
              </button>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-700">
                Qualification
              </label>
              <select
                value={item.degree}
                onChange={(e) =>
                  updateEntry("education", index, "degree", e.target.value)
                }
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-black"
              >
                <option value="">Select qualification</option>
                <option value="Class X">Class X</option>
                <option value="Class XII">Class XII</option>
                <option value="Diploma">Diploma</option>
                <option value="Bachelor's Degree">Bachelor's Degree</option>
                <option value="Master's Degree">Master's Degree</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <Input label="School / College Name"
              placeholder="Institution name"
              value={item.institution}
              onChange={(v) => updateEntry("education", index, "institution", v)} />

            <Input label="Field of Study / Stream"
              placeholder="Science, Computer Science, etc."
              value={item.field}
              onChange={(v) => updateEntry("education", index, "field", v)} />

            <div className="grid grid-cols-2 gap-4">
              <Input label="Start Year" placeholder="2022"
                value={item.startYear}
                onChange={(v) => updateEntry("education", index, "startYear", v)} />

              <Input label="End Year" placeholder="2026"
                value={item.endYear}
                onChange={(v) => updateEntry("education", index, "endYear", v)} />
            </div>

            <Input label="Grade / Percentage / CGPA"
              placeholder="8.5 CGPA or 85%"
              value={item.grade}
              onChange={(v) => updateEntry("education", index, "grade", v)} />
          </div>
        ))}

        <button
          type="button"
          onClick={() => addEntry("education", {
            degree: "",
            institution: "",
            field: "",
            startYear: "",
            endYear: "",
            grade: "",
          })}
          className="w-full rounded-xl border-2 border-dashed border-gray-300 py-4 font-medium hover:border-black"
        >
          + Add Education
        </button>
      </div>
    );
  }

  
  if (step === 7) {
    return (
      <div className="space-y-5">
  
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
          <h3 className="font-semibold text-gray-800">
            Achievements & Certifications
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Highlight your awards, coding achievements, certifications and
            important milestones.
          </p>
        </div>
  
        {data.achievements.map((item, index) => (
          <div
            key={index}
            className="space-y-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-gray-800">
                  Achievement {index + 1}
                </h3>
                <p className="text-xs text-gray-400">
                  Add details about your accomplishment
                </p>
              </div>
  
              <button
                type="button"
                onClick={() => removeEntry("achievements", index)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-red-500 transition hover:bg-red-50"
              >
                Remove
              </button>
            </div>
  
            <Input
              label="Achievement / Certification Title"
              placeholder="e.g. Google Cloud Certified, Hackathon Winner"
              value={item.title}
              onChange={(v) =>
                updateEntry("achievements", index, "title", v)
              }
            />
  
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input
                label="Organization / Issuer"
                placeholder="e.g. Google, Codeforces, SIH"
                value={item.issuer}
                onChange={(v) =>
                  updateEntry("achievements", index, "issuer", v)
                }
              />
  
              <Input
                label="Date / Year"
                placeholder="e.g. 2025"
                value={item.date}
                onChange={(v) =>
                  updateEntry("achievements", index, "date", v)
                }
              />
            </div>
  
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-700">
                Description
              </label>
              <textarea
                rows={3}
                value={item.description}
                onChange={(e) =>
                  updateEntry(
                    "achievements",
                    index,
                    "description",
                    e.target.value
                  )
                }
                placeholder="Briefly describe what you achieved..."
                className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-gray-100"
              />
            </div>
          </div>
        ))}
  
        <button
          type="button"
          onClick={() =>
            addEntry("achievements", {
              title: "",
              issuer: "",
              date: "",
              description: "",
            })
          }
          className="w-full rounded-xl border-2 border-dashed border-gray-300 py-4 font-semibold text-gray-600 transition hover:border-black hover:bg-gray-50 hover:text-black"
        >
          + Add Achievement / Certification
        </button>
      </div>
    );
  }
  

  return null;
}

export default ResumeForem;
