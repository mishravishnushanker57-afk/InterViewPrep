import React, { useState, useRef } from "react";
import html2pdf from "html2pdf.js";
import { useNavigate } from "react-router-dom";

import ResumeForem from "../components/resume/ResumeForem";
import initialData from "../components/resume/initialData";
import TemplateRenderer from "../components/resume/templates/TemplateRender";

import {
  FiEye,
  FiX,
  FiHome,
  FiFileText,
  FiUser,
  FiCheck,
  FiDownload
} from "react-icons/fi";
import { useCoins } from "../apis/user.api";

const steps = [
  "Personal Details",
  "Professional Summary",
  "Skills",
  "Experience",
  "Projects",
  "Education",
  "Achievements",
];

const templates = [
  {
    id: "template1",
    name: "Classic Reference",
    description: "Traditional professional layout",
  },
  {
    id: "jake",
    name: "Jake's Resume",
    description: "Clean technical resume",
  },
  {
    id: "deedy",
    name: "Deedy",
    description: "Two-column academic layout",
  },
  {
    id: "modern",
    name: "Modern Professional",
    description: "Contemporary corporate design",
  },
  {
    id: "minimal",
    name: "Minimal Technical",
    description: "Compact and typography-focused",
  },
  {
    id: "satvil",
    name: "Satvil",
    description: "Academic and professional layout",
  },
];

function ResumeBuilder({ user, setUser }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [data, setData] = useState(initialData);
  const [showPreview, setShowPreview] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState("template1");
  const resumeRef = useRef(null);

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
    setShowPreview(true);
  };

  const progress = Math.round((currentStep / steps.length) * 100);

  const handleDownloadPDF = async () => {
    try {
      const element = resumeRef.current;
  
      if (!element) {
        alert("Resume preview not found!");
        return;
      }
  
      const options = {
        margin: 0,
        filename: `${data.name || "My_Resume"}.pdf`,
        image: {
          type: "jpeg",
          quality: 0.98,
        },
        html2canvas: {
          scale: 2,
          useCORS: true,
          logging: false,
          scrollY: 0,
          backgroundColor: "#ffffff",
        
          onclone: (clonedDoc) => {
            const elements = clonedDoc.querySelectorAll("*");
        
            elements.forEach((el) => {
              const computed = window.getComputedStyle(el);
        
              if (computed.color.includes("oklch")) {
                el.style.color = "#000000";
              }
        
              if (computed.backgroundColor.includes("oklch")) {
                el.style.backgroundColor = "transparent";
              }
        
              if (computed.borderColor.includes("oklch")) {
                el.style.borderColor = "#cccccc";
              }
            });
          },
        },
        jsPDF: {
          unit: "mm",
          format: "a4",
          orientation: "portrait",
        },
      };
  
      await html2pdf().set(options).from(element).save();

          // 1. Deduct 20 coins
                  const coinResponse = await useCoins({
                      action: "resume-scorer"
                  });
          
                  if (!coinResponse?.success) {
                      throw new Error(
                          coinResponse?.message || "Coin deduction failed."
                      );
                  }
          
                  // 2. Update frontend user state
                  setUser((prev) => ({
                      ...prev,
                      interviewCoin: coinResponse?.interviewCoin
                  }));
  
    } catch (error) {
      console.error("PDF Download Error:", error);
      alert("PDF generation failed. Check the browser console.");
    }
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
              className="flex items-center gap-2 text-sm text-gray-600 transition hover:text-black"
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
      <main className="mx-auto max-w-7xl px-4 py-10">

        {/* PAGE HEADING */}
        <div className="mb-10 text-center">
          <p className="mb-2 text-sm font-semibold tracking-widest text-gray-500">
            RESUME BUILDER
          </p>

          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Build Your Resume
          </h1>

          <p className="mt-3 text-gray-500">
            Add your details, choose a design and preview your resume.
          </p>
        </div>

        {/* FORM SECTION */}
        <div className="mx-auto max-w-4xl">

          {/* PROGRESS */}
          <div className="mb-8">
            <div className="mb-3 flex justify-between text-sm">
              <span className="font-medium text-gray-700">
                Step {currentStep} of {steps.length}
              </span>

              <span className="text-gray-500">
                {progress}% completed
              </span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-gray-200">
              <div
                className="h-full rounded-full bg-black transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* STEP INDICATORS */}
            <div className="mt-4 hidden flex-wrap gap-2 md:flex">
              {steps.map((step, index) => {
                const stepNumber = index + 1;
                const active = currentStep === stepNumber;
                const completed = currentStep > stepNumber;

                return (
                  <div
                    key={step}
                    className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs ${
                      active
                        ? "bg-black text-white"
                        : completed
                        ? "bg-gray-200 text-gray-800"
                        : "bg-white text-gray-400"
                    }`}
                  >
                    {completed && <FiCheck /> }
                    {step}
                  </div>
                );
              })}
            </div>
          </div>

          {/* FORM CARD */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">

            <div className="mb-7">
              <p className="mb-2 text-sm text-gray-400">
                STEP 0{currentStep}
              </p>

              <h2 className="text-2xl font-semibold text-gray-900">
                {steps[currentStep - 1]}
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Fill in your details. You can skip this step if it does not apply.
              </p>
            </div>

            <ResumeForem
              step={currentStep}
              data={data}
              setData={setData}
            />

            {/* FORM NAVIGATION */}
            <div className="mt-10 flex items-center justify-between border-t border-gray-100 pt-6">

              <button
                onClick={previousStep}
                disabled={currentStep === 1}
                className="rounded-xl border border-gray-300 px-5 py-2.5 text-sm font-medium transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-30"
              >
                ← Previous
              </button>

              <div className="flex gap-3">

                {currentStep < steps.length && (
                  <button
                    onClick={nextStep}
                    className="rounded-xl px-4 py-2.5 text-sm text-gray-500 transition hover:bg-gray-100"
                  >
                    Skip
                  </button>
                )}

                {currentStep < steps.length ? (
                  <button
                    onClick={nextStep}
                    className="rounded-xl bg-black px-6 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
                  >
                    Next →
                  </button>
                ) : (
                  <button
                    onClick={handleFinish}
                    className="rounded-xl bg-black px-6 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
                  >
                    Complete Resume
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* TEMPLATE SELECTION */}
          <section className="mt-10">
            <div className="mb-5">
              <p className="text-sm font-semibold tracking-widest text-gray-500">
                DESIGN
              </p>

              <h2 className="mt-1 text-2xl font-bold text-gray-900">
                Choose Your Template
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Select a design. Your resume preview will use this template.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {templates.map((template, index) => {
                const isSelected = selectedTemplate === template.id;

                return (
                  <button
                    key={template.id}
                    onClick={() => setSelectedTemplate(template.id)}
                    className={`relative rounded-2xl border p-5 text-left transition duration-200 hover:-translate-y-1 hover:shadow-md ${
                      isSelected
                        ? "border-black bg-gray-100 shadow-sm"
                        : "border-gray-200 bg-white hover:border-gray-400"
                    }`}
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-xs font-semibold tracking-widest text-gray-400">
                        TEMPLATE 0{index + 1}
                      </span>

                      {isSelected && (
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black text-white">
                          <FiCheck size={14} />
                        </span>
                      )}
                    </div>

                    <h3 className="font-semibold text-gray-900">
                      {template.name}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      {template.description}
                    </p>

                    <p className={`mt-4 text-xs font-semibold ${
                      isSelected ? "text-black" : "text-gray-400"
                    }`}>
                      {isSelected ? "SELECTED" : "SELECT TEMPLATE"}
                    </p>
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setShowPreview(true)}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-gray-800 sm:w-auto"
            >
              <FiEye size={17} />
              Preview Selected Template
            </button>

          </section>
        </div>
      </main>

      {/* MOBILE PREVIEW BUTTON */}
      <button
        onClick={() => setShowPreview(true)}
        className="fixed bottom-6 right-5 z-30 flex items-center gap-2 rounded-full bg-black px-5 py-3 text-sm font-medium text-white shadow-xl lg:hidden"
      >
        <FiEye />
        Preview
      </button>

      {/* PREVIEW MODAL */}
      {showPreview && (
        <div className="fixed inset-0 z-50 flex justify-center overflow-y-auto bg-black/70 p-3 sm:p-6">

          <div className="my-auto w-full max-w-6xl rounded-2xl bg-gray-100 p-4 shadow-2xl sm:p-6">

            {/* MODAL HEADER */}
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Resume Preview
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  {
                    templates.find(
                      (template) => template.id === selectedTemplate
                    )?.name
                  }
                </p>
              </div>

              <button
                onClick={() => setShowPreview(false)}
                className="rounded-full p-2 text-gray-600 transition hover:bg-gray-200 hover:text-black"
              >
                <FiX size={22} />
              </button>

              <button
  onClick={handleDownloadPDF}
  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-all flex items-center gap-2"
>
  <FiDownload />
  Download PDF
</button>


            </div>

            {/* TEMPLATE PREVIEW */}
{/* TEMPLATE PREVIEW */}
<div className="max-h-[75vh] overflow-auto rounded-lg bg-gray-200 p-2 sm:p-5">
  <div className="mx-auto w-full max-w-[210mm]">
    <div ref={resumeRef}>
      <TemplateRenderer
        data={data}
        selectedTemplate={selectedTemplate}
      />
    </div>
  </div>
</div>

            {/* MODAL FOOTER */}
            <div className="mt-5 flex flex-wrap justify-between gap-3 border-t border-gray-200 pt-5">

              <button
                onClick={() => setShowPreview(false)}
                className="rounded-xl border border-gray-300 px-5 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-200"
              >
                Continue Editing
              </button>

              <button
                onClick={() => {
                  setShowPreview(false);
                  navigate("/dashboard");
                }}
                className="rounded-xl bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-gray-800"
              >
                Finish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ResumeBuilder;
