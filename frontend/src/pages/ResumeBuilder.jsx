
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ResumeForem from "../components/resume/ResumeForem";
import initialData from "../components/resume/initialData";
import {
  FiEye,
  FiX,
  FiHome,
  FiFileText,
  FiUser,
} from "react-icons/fi";

const steps = [
  "Personal Details",
  "Professional Summary",
  "Skills",
  "Experience",
  "Projects",
  "Education",
];

function ResumeBuilder({ user, setUser }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [data, setData] = useState(initialData);
  const [showPreview, setShowPreview] = useState(false);

  const navigate = useNavigate();

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const previousStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleFinish = () => {
    console.log("Resume Data:", data);
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* NAVBAR */}
      <nav className="sticky top-0 z-40 border-b border-gray-200 bg-white/90 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-black text-white">
              <FiFileText size={18} />
            </div>
            <span className="text-xl font-bold tracking-tight">
              InterViewPrep
            </span>
          </div>

          <div className="flex items-center gap-5">
            <button
              onClick={() => navigate("/dashboard")}
              className="flex items-center gap-2 text-sm text-gray-600 hover:text-black"
            >
              <FiHome />
              <span className="hidden sm:inline">Dashboard</span>
            </button>

            <div className="flex items-center gap-2 border-l pl-5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100">
                <FiUser />
              </div>

              <span className="hidden text-sm font-medium sm:block">
                {user?.name || "User"}
              </span>
            </div>
          </div>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <div className="mx-auto max-w-7xl px-4 py-10">

        <div className="mb-8 text-center">
          <p className="mb-2 text-sm font-medium text-gray-500">
            RESUME BUILDER
          </p>

          <h1 className="text-3xl font-bold text-gray-900">
            Build Your Resume
          </h1>

          <p className="mt-2 text-gray-500">
            Complete each step to create your professional resume.
          </p>
        </div>

        <div className="flex items-start gap-5">

          {/* FORM SECTION */}
          <div className="min-w-0 flex-1">

            {/* Progress */}
            <div className="mb-8">
              <div className="mb-3 flex justify-between text-sm">
                <span className="font-medium text-gray-700">
                  Step {currentStep} of {steps.length}
                </span>

                <span className="text-gray-500">
                  {Math.round((currentStep / steps.length) * 100)}% completed
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-gray-200">
                <div
                  className="h-full rounded-full bg-black transition-all duration-500"
                  style={{
                    width: `${(currentStep / steps.length) * 100}%`,
                  }}
                />
              </div>
            </div>

            {/* Form Card */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">

              <div className="mb-7">
                <p className="mb-2 text-sm text-gray-400">
                  STEP 0{currentStep}
                </p>

                <h2 className="text-2xl font-semibold text-gray-900">
                  {steps[currentStep - 1]}
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  Fill in your details or skip this step.
                </p>
              </div>

              <ResumeForem
                step={currentStep}
                data={data}
                setData={setData}
              />

              {/* Navigation */}
              <div className="mt-10 flex items-center justify-between border-t border-gray-100 pt-6">

                <button
                  onClick={previousStep}
                  disabled={currentStep === 1}
                  className="rounded-xl border border-gray-300 px-5 py-2.5 text-sm font-medium hover:bg-gray-100 disabled:opacity-30"
                >
                  ← Previous
                </button>

                <div className="flex gap-3">
                  {currentStep < steps.length && (
                    <button
                      onClick={nextStep}
                      className="rounded-xl px-4 py-2.5 text-sm text-gray-500 hover:bg-gray-100"
                    >
                      Skip
                    </button>
                  )}

                  {currentStep < steps.length ? (
                    <button
                      onClick={nextStep}
                      className="rounded-xl bg-black px-6 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
                    >
                      Next →
                    </button>
                  ) : (
                    <button
                      onClick={handleFinish}
                      className="rounded-xl bg-black px-6 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
                    >
                      Complete Resume
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE PREVIEW BUTTON */}
          <div className="sticky top-24 hidden shrink-0 lg:block">
            <button
              onClick={() => setShowPreview(true)}
              className="flex items-center gap-2 rounded-xl bg-black px-5 py-3 text-sm font-medium text-white shadow-lg transition hover:-translate-y-1 hover:bg-gray-800"
            >
              <FiEye size={17} />
              Preview Resume
            </button>
          </div>

        </div>

        {/* MOBILE PREVIEW BUTTON */}
        <button
          onClick={() => setShowPreview(true)}
          className="fixed bottom-6 right-5 z-30 flex items-center gap-2 rounded-full bg-black px-5 py-3 text-sm font-medium text-white shadow-xl lg:hidden"
        >
          <FiEye />
          Preview
        </button>
      </div>

      {/* PREVIEW MODAL */}
      {showPreview && (
        <div className="fixed inset-0 z-50 flex justify-center overflow-y-auto bg-black/60 p-4">

          <div className="my-auto w-full max-w-3xl rounded-2xl bg-white p-6 shadow-2xl sm:p-10">

            <div className="mb-6 flex items-center justify-between border-b pb-4">
              <div>
                <h2 className="text-xl font-bold">Resume Preview</h2>
                <p className="text-sm text-gray-500">
                  Your current resume details
                </p>
              </div>

              <button
                onClick={() => setShowPreview(false)}
                className="rounded-full p-2 hover:bg-gray-100"
              >
                <FiX size={22} />
              </button>
            </div>

            {/* Resume Content */}
            <div className="space-y-6 text-gray-800">

              <div className="border-b pb-5 text-center">
                <h1 className="text-3xl font-bold">
                  {data.name || "Your Name"}
                </h1>

                <p className="mt-2 text-sm text-gray-500">
                  {[data.email, data.phone, data.location]
                    .filter(Boolean)
                    .join(" | ")}
                </p>

                <div className="mt-2 flex flex-wrap justify-center gap-3 text-sm">
                  {data.linkedin && (
                    <a href={data.linkedin} target="_blank" rel="noreferrer" className="text-blue-600">
                      LinkedIn
                    </a>
                  )}

                  {data.github && (
                    <a href={data.github} target="_blank" rel="noreferrer" className="text-blue-600">
                      GitHub
                    </a>
                  )}
                </div>
              </div>

              {data.summary && (
                <section>
                  <h3 className="mb-2 border-b pb-1 font-bold uppercase">
                    Professional Summary
                  </h3>
                  <p className="text-sm">{data.summary}</p>
                </section>
              )}

              {data.skills && (
                <section>
                  <h3 className="mb-2 border-b pb-1 font-bold uppercase">
                    Skills
                  </h3>
                  <p className="text-sm">{data.skills}</p>
                </section>
              )}

              {data.experience.length > 0 && (
                <section>
                  <h3 className="mb-3 border-b pb-1 font-bold uppercase">
                    Experience
                  </h3>

                  {data.experience.map((item, index) => (
                    <div key={index} className="mb-4">
                      <h4 className="font-semibold">
                        {item.role || "Job Title"}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {item.company} {item.location && `| ${item.location}`}
                      </p>
                      <p className="text-xs text-gray-500">
                        {item.startDate} - {item.endDate}
                      </p>
                      <p className="mt-1 text-sm">{item.description}</p>
                    </div>
                  ))}
                </section>
              )}

              {data.projects.length > 0 && (
                <section>
                  <h3 className="mb-3 border-b pb-1 font-bold uppercase">
                    Projects
                  </h3>

                  {data.projects.map((item, index) => (
                    <div key={index} className="mb-4">
                      <h4 className="font-semibold">
                        {item.title || "Project Name"}
                      </h4>
                      <p className="text-sm">{item.technologies}</p>
                      <p className="mt-1 text-sm">{item.description}</p>
                      {item.link && (
                        <a href={item.link} target="_blank" rel="noreferrer" className="text-sm text-blue-600">
                          Project Link
                        </a>
                      )}
                    </div>
                  ))}
                </section>
              )}

              {data.education.length > 0 && (
                <section>
                  <h3 className="mb-3 border-b pb-1 font-bold uppercase">
                    Education
                  </h3>

                  {data.education.map((item, index) => (
                    <div key={index} className="mb-4">
                      <h4 className="font-semibold">
                        {item.degree} {item.field && `in ${item.field}`}
                      </h4>
                      <p className="text-sm">{item.institution}</p>
                      <p className="text-xs text-gray-500">
                        {item.startYear} - {item.endYear}
                      </p>
                      <p className="text-sm">{item.grade}</p>
                    </div>
                  ))}
                </section>
              )}

            </div>

            <div className="mt-8 flex justify-end border-t pt-5">
              <button
                onClick={() => setShowPreview(false)}
                className="rounded-xl bg-black px-6 py-3 text-sm font-medium text-white hover:bg-gray-800"
              >
                Continue Editing
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

export default ResumeBuilder;
