import SponsorEditor from "../SponsorsTab/SponsorEditor";
import SponsorsTab from "../SponsorsTab/SponsorsTab";
import { Accordion } from "semantic-ui-react";
import React, { useState } from "react";

export default function SponsorEditorAccordion() {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="accordion-button-group">
      <Accordion
        fluid
        styled
        onTitleClick={() => setExpanded((value) => !value)}
        panels={[
          {
            active: expanded,
            key: "sponsorEditor",
            title: "Sponsors",
            content: { content: expanded && <SponsorsTab notSummaryView /> },
          },
        ]}
      />
      <div className="accordion-buttons-container">
        <SponsorEditor />
      </div>
    </div>
  );
}
