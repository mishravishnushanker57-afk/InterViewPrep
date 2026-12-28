
import React from "react";

import Template1 from "./template1";
import JakeTemplate from "./template2";
import DeedyTemplate from "./template3";
import ModernTemplate from "./template4";
import MinimalTemplate from "./template5";
import SatvilTemplate from "./template6";

const templates = {
  template1: Template1,
  jake: JakeTemplate,
  deedy: DeedyTemplate,
  modern: ModernTemplate,
  minimal: MinimalTemplate,
  satvil: SatvilTemplate,
};

function TemplateRenderer({ data, selectedTemplate }) {
  const SelectedTemplate = templates[selectedTemplate] || Template1;

  return <SelectedTemplate data={data} />;
}

export default TemplateRenderer;
