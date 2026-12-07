import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableHeaderCell,
  TableRow,
  Accordion,
} from "semantic-ui-react";
import _ from "lodash";
import ActionPanel from "./ActionPanel";
import { formatDateNoOffset } from "../../../util/functions/utils";
import PreviewHtml from "../../../util/components/PreviewHtml";
import GanttChart from "../../DashboardTab/TimelinesView/Timeline/GanttChart";
import {
  isSemesterActive,
  formatActionTarget,
} from "../../../util/functions/utils";
import "../../../../css/components/tabs/action.css";
import "../../../../css/utils/responsive.css";

export default function ActionTable(props) {
  // TODO: This is pretty inefficient and will get slower as more semesters are added - find better way to handle this.
  const semester = props.semesterData.find(
    (s) => s.semester_id === props.actions[0]?.semester,
  );
  const project = props.projectData.find(
    (project) => project.semester === props.actions[0]?.semester,
  );

  const typeLabel = (t) =>
    ({
      individual: "Individual Action",
      team: "Team Action",
      coach: "Coach Action",
      admin: "Admin Action",
      peer_evaluation: "Peer Evaluation",
      student_announcement: "Student Announcement",
      coach_announcement: "Coach Announcement",
      break_period: "Break Period",
    })[t] || t;

  const rowState = (action) => {
    if (action.action_target === "break_period") return "action-state-purple";
    const now = new Date();
    const start = new Date(action.start_date);
    const due = new Date(action.due_date);
    if (now > due) return "action-state-gray";
    if (now >= start) return "action-state-yellow";
    return "action-state-green";
  };

  // if there is no semester, then there are no actions
  const semesterName = semester?.name || "No Semester";
  const semesterStart = semester?.start_date || "No Start Date";
  const semesterEnd = semester?.end_date || "No End Date";

  const projectTitle = project?.title || "No Project";
  const projectId = project?.project_id || "No Project Id";

  // const semesterName = props.semesterData.find(semester => props.actions[0].semester === semester.semester_id)?.name;
  const [open, setOpen] = React.useState("false");
  const [closeOnDocClick, setCloseOnDocClick] = useState(true);
  const [active, setActive] = useState(
    isSemesterActive(semester?.start_date, semester?.end_date),
  );

  function isOpenCallback(isOpen) {
    setCloseOnDocClick(!isOpen);
  }

  const renderActions = () => {
    let actions = _.sortBy(props.actions, ["due_date", "start_date"]);

    return actions.map((action, i) => {
      return (
        <TableRow key={i} className={rowState(action)}>
          <TableCell>{action.action_title}</TableCell>
          <TableCell>{formatActionTarget(action.action_target)}</TableCell>
          <TableCell>
            <span className="mobile-only-label">Start Date: </span>
            {formatDateNoOffset(action.start_date)}
          </TableCell>
          <TableCell>
            <span className="mobile-only-label">End Date: </span>
            {formatDateNoOffset(action.due_date)}
          </TableCell>
          <TableCell>
            <div className="accordion-buttons-container action-buttons-cell action-table-buttons">
              <ActionPanel
                actionData={action}
                semesterData={props.semesterData}
                header={`Currently Editing "${action.action_title}" ${typeLabel(action.action_target)}`}
                key={"editAction-" + i}
                callback={props.callback}
              />
              <ActionPanel
                actionData={action}
                semesterData={props.semesterData}
                header={`Currently Copying "${action.action_title}"`}
                create={true}
                buttonIcon={"clone outline"}
                key={"copyAction-" + i}
                callback={props.callback}
              />
              <PreviewHtml
                autoLoadSubmissions={props.autoLoadSubmissions}
                action={action}
                projectName={projectTitle}
                projectId={projectId}
                semesterName={semesterName}
                header={`Currently Viewing "${action.action_title}"`}
                key={"viewHtml-" + i}
                previewOnly={true}
              />
            </div>
          </TableCell>
        </TableRow>
      );
    });
  };

  let title;
  if (props.actions[0].name === null) {
    title = "No semester";
  } else {
    title = semesterName;
  }

  return (
    <>
      <Accordion
        fluid
        styled
        panels={[
          {
            key: "actionEditor",
            title: title || "No Semester",
            active: active,
            content: {
              content: (
                <div>
                  <Table stackable className="stackable-hide-header">
                    <TableHeader>
                      <TableRow key={"actionEditorTableHeaders"}>
                        <TableHeaderCell
                        // sorted={proposalData.column === COLUMNS.DATE ? proposalData.direction : null}
                        // onClick={() => changeSort(COLUMNS.DATE)}
                        >
                          Title
                        </TableHeaderCell>

                        <TableHeaderCell
                        // sorted={proposalData.column === COLUMNS.ACTION ? proposalData.direction : null}
                        // onClick={() => changeSort(COLUMNS.ACTION)}
                        >
                          Type
                        </TableHeaderCell>
                        <TableHeaderCell
                        // sorted={proposalData.column === COLUMNS.TITLE ? proposalData.direction : null}
                        // onClick={() => changeSort(COLUMNS.TITLE)}
                        >
                          Start Date
                        </TableHeaderCell>
                        <TableHeaderCell
                        // sorted={proposalData.column === COLUMNS.ATTACHMENTS ? proposalData.direction : null}
                        // onClick={() => changeSort(COLUMNS.ATTACHMENTS)}
                        >
                          End Date
                        </TableHeaderCell>
                        <TableHeaderCell
                        // sorted={proposalData.column === COLUMNS.EDIT ? proposalData.direction : null}
                        // onClick={() => changeSort(COLUMNS.EDIT)}
                        >
                          Edit / Copy / Preview
                        </TableHeaderCell>
                      </TableRow>
                    </TableHeader>
                    <TableBody>{renderActions()}</TableBody>
                  </Table>
                  <GanttChart
                    autoLoadSubmissions
                    admin="true"
                    semesterData={props.semesterData}
                    semesterName={semesterName}
                    projectName={projectTitle}
                    projectId={projectId}
                    projectStart={semesterStart}
                    projectEnd={semesterEnd}
                    actions={props.actions}
                    isOpen={open}
                  />
                </div>
              ),
            },
          },
        ]}
        onTitleClick={() => {
          setActive(!active);
        }}
      />
    </>
  );
}
