import React, { useState } from "react";
import ModalWrapper from "../../../../shared/ModalWrapper";
import SubmissionViewerModalContent from "./SubmissionViewerModalContent";
import { Button } from "semantic-ui-react";
import { formatActionTarget } from "../../../../util/functions/utils";

export default function SubmissionViewerModal(props) {
  const {
    action,
    target,
    semesterName,
    projectName,
    noSubmission,
    trigger,
    defaultOpen,
    onClosed,
  } = props;
  const [open, setOpen] = useState(!trigger || !!defaultOpen);

  const handleClose = () => {
    setOpen(false);
    onClosed?.();
  };

  return (
    <ModalWrapper
      className="exemplary-modal"
      mountNode={document.body}
      open={open}
      onOpen={() => setOpen(true)}
      onClose={handleClose}
      closeOnDimmerClick={true}
      closeOnEscape={true}
      size="large" // for peer evaluations
      trigger={trigger && <div onClick={() => setOpen(true)}> {trigger} </div>}
      title={`Submission for ${action.action_title} (${formatActionTarget(target)} Action)`}
      actions={[
        <Button key="close" onClick={handleClose}>
          Close
        </Button>,
      ]}
    >
      <SubmissionViewerModalContent
        action={action}
        target={target}
        semesterName={semesterName}
        projectName={projectName}
        noSubmission={noSubmission}
      />
    </ModalWrapper>
  );
}
