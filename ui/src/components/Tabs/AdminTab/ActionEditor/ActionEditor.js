import React, { useEffect, useState } from "react";
import { Accordion } from "semantic-ui-react";
import { config } from "../../../util/functions/constants";
import { SecureFetch } from "../../../util/functions/secureFetch";
import DuplicateSemesterPanel from "./DuplicateSemesterPanel";
import ActionPanel from "./ActionPanel";
import ActionTable from "./ActionTable";

export default function ActionEditor(props) {
  const [actions, setActionsData] = useState([]);
  const [expanded, setExpanded] = useState(false);
  const [copyModalOpen, setCopyModalOpen] = useState(false);

  const getActionData = () => {
    SecureFetch(config.url.API_GET_ACTIONS)
      .then((response) => response.json())
      .then((actionsData) => {
        setActionsData(actionsData);
      })
      .catch((error) => {
        setActionsData([]); //unable to get actions, semester is null
        alert(
          "Failed to get actions data " +
            error +
            " \n No actions will be displayed",
        );
      });
  };

  useEffect(() => {
    if (expanded) getActionData();
  }, [expanded]);

  let semesterPanels = [];
  if (expanded && actions) {
    let semesterMap = {};
    for (let i = 0; i < actions.length; i++) {
      let actionData = actions[i];
      if (!semesterMap[actionData.semester]) {
        semesterMap[actionData.semester] = [];
      }
      semesterMap[actionData.semester].push(actionData);
    }

    const sortedSemesters = Object.entries(semesterMap).sort(([a], [b]) => {
      const semesterA = props.semesterData.find(
        (s) => String(s.semester_id) === a,
      );
      const semesterB = props.semesterData.find(
        (s) => String(s.semester_id) === b,
      );

      return (
        new Date(semesterB?.end_date || 0) - new Date(semesterA?.end_date || 0)
      );
    });

    for (const [key, value] of sortedSemesters) {
      semesterPanels.push(
        <ActionTable
          key={key}
          actions={value}
          semesterData={props.semesterData}
          callback={getActionData}
        />,
      );
    }
  }

  return (
    <div className="accordion-button-group">
      <Accordion
        fluid
        styled
        onTitleClick={() => setExpanded((value) => !value)}
        panels={[
          {
            key: "actionEditor",
            active: expanded,
            title: "Action / Announcement / Peer Eval / Break Period",
            content: { content: semesterPanels },
          },
        ]}
      />
      <div className="accordion-buttons-container">
        <ActionPanel
          semesterData={props.semesterData}
          header={"New Action / Announcement / Peer Eval / Break Period"}
          create={true}
          key={"createAction"}
          callback={getActionData}
        />
        <button
          className="ui icon button"
          title="Copy Action / Announcement / Peer Eval / Break Period"
          onClick={() => setCopyModalOpen(true)}
        >
          <i className="clone outline icon" />
        </button>

        <DuplicateSemesterPanel
          open={copyModalOpen}
          onClose={() => setCopyModalOpen(false)}
          semesterData={props.semesterData}
          callback={getActionData}
        />
      </div>
    </div>
  );
}
