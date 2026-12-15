import React, { useState } from "react";
import { Popup, Button } from "semantic-ui-react";
import { ACTION_TARGETS } from "../../../util/functions/constants";
import { formatDateNoOffset } from "../../../util/functions/utils";
import ActionPanel from "./ActionPanel";
import PreviewHtml from "../../../util/components/PreviewHtml";
import "../../../../css/components/tabs/action.css";

const submissionTypeMap = {
  [ACTION_TARGETS.individual]: "Individual",
  [ACTION_TARGETS.team]: "Team",
  [ACTION_TARGETS.coach]: "Coach",
  [ACTION_TARGETS.admin]: "Admin",
};

function ActionToolTip(props) {
  const [closeOnDocClick, setCloseOnDocClick] = useState(true);
  const [popupContext, setPopupContext] = useState(null);

  // solely exists as a weird workaround so that when a modal is open the tooltip popup doesn't close when
  // clicking elements on the modal
  function isOpenCallback(isOpen) {
    setCloseOnDocClick(!isOpen);
  }

  const metadata = () => {
    return (
      <>
        <p>{props.action?.short_desc}</p>
        <p>Starts:{formatDateNoOffset(props.action?.start_date)}</p>
        <p>Due: {formatDateNoOffset(props.action?.due_date)}</p>
        <p>Submission Type: {submissionTypeMap[props.action?.action_target]}</p>
      </>
    );
  };

  const content = () => {
    return (
      <div className="content">
        {metadata()}
        <span className="spacer" />
        {/*
         * Not sure if it makes more sense to check action.state or action.start_date.
         * However, action.state is based off of server time whereas if we parse action.start_date,
         * we need to deal with parsing with time zones and all of that.
         */}
        <div className="accordion-buttons-container accordion-buttons-container-static">
          <ActionPanel
            trigger={
              <Button fluid className="view-action-button">
                Edit Action
              </Button>
            }
            isOpenCallback={isOpenCallback}
            actionData={props.action}
            semesterData={props.semesterData}
            header={`Currently Editing "${props.action.action_title}"`}
            key={"editAction-" + props.index}
          />
          <PreviewHtml
            autoLoadSubmissions={props.autoLoadSubmissions}
            trigger={
              <Button fluid className="view-action-button">
                View Action
              </Button>
            }
            isOpenCallback={isOpenCallback}
            action={props.action}
            semesterName={props.semesterName}
            projectName={props.projectName}
            projectId={props.projectId}
            header={`Currently Viewing "${props.action.action_title}"`}
            key={"viewHtml-" + props.index}
            previewOnly={true}
          />
        </div>
      </div>
    );
  };

  if (props.noPopup) {
    return (
      <div className={`no-popup-tooltip ${props.color}`}>
        <h4>{props.action?.action_title}</h4>
        {content()}
      </div>
    );
  }

  return (
    <Popup
      header={props.action?.action_title}
      content={content()}
      closeOnDocumentClick={closeOnDocClick}
      className="universal-tooltip"
      trigger={props.trigger}
      on="click"
      context={popupContext}
      position="top center"
      basic
      style={{ transform: "translateY(50%)" }}
      onOpen={(event) => {
        if (event && event.clientX !== undefined) {
          setPopupContext({
            getBoundingClientRect: () => ({
              width: 0,
              height: 0,
              top: event.clientY,
              bottom: event.clientY,
              left: event.clientX,
              right: event.clientX,
            }),
          });
        }
      }}
    />
  );
}

export default ActionToolTip;
