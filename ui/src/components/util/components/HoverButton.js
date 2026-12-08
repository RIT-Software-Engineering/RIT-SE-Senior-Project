import React, { useState } from "react";
import { Popup } from "semantic-ui-react";

export default function HoverButton({ content, children }) {
  const [open, setOpen] = useState(false);
  const [suppressed, setSuppressed] = useState(false);
  const isInside = (e) => e.currentTarget.contains(e.target);

  return (
    <Popup
      content={content}
      className="universal-tooltip"
      position="top center"
      open={open}
      //theres a simpler way to make the hover dissapear but this stops it from coming back if the moues leaves the screen.
      trigger={
        <span
          onMouseEnter={(e) => {
            if (isInside(e) && !suppressed) setOpen(true);
          }}
          onMouseLeave={(e) => {
            if (!isInside(e)) return;
            setOpen(false);
            setSuppressed(false);
          }}
          onClickCapture={(e) => {
            if (!isInside(e)) return;
            setOpen(false);
            setSuppressed(true);
          }}
        >
          {children}
        </span>
      }
    />
  );
}
