import React, { useEffect, useState, useContext, Suspense } from "react";
import ActionElements from "./ActionElements";
import UpcomingActions from "./UpcomingActions";
import { SecureFetch } from "../../../../util/functions/secureFetch";
import { config, USERTYPES } from "../../../../util/functions/constants";
import { UserContext } from "../../../../util/functions/UserContext";
import TimelineCheckboxes from "./TimelineCheckboxes";
import { Calendar } from "../../../../util/components/Calendar";
import { Checkbox } from "semantic-ui-react";
import "../../../../../css/components/tabs/timeline.css";

const GanttChart = React.lazy(() => import("./GanttChart"));

export default function Timeline(props) {
  const [actions, setActions] = useState([]);
  const userContext = useContext(UserContext);

  const defaultRelevantActionsView =
    userContext.user?.profile_info?.relevant_actions_view !== false;

  const [relevantActionsVisible, setRelevantActionsVisible] = useState(
    defaultRelevantActionsView,
  );

  const profile = userContext.user?.profile_info;
  const enabled = (value) => [true, 1, "true", "1"].includes(value);
  const milestoneDefault = enabled(profile?.milestone_view ?? true);
  const ganttDefault = enabled(profile?.gantt_view ?? true);
  const calendarDefault = enabled(profile?.calendar_view ?? false);
  const [milestoneVisible, setMilestoneVisible] = useState(milestoneDefault);
  const [ganttVisible, setGanttVisible] = useState(ganttDefault);
  const [calendarVisible, setCalendarVisible] = useState(calendarDefault);

  useEffect(() => {
    setMilestoneVisible(milestoneDefault);
    setGanttVisible(ganttDefault);
    setCalendarVisible(calendarDefault);
  }, [
    userContext.user?.user,
    props.elementData?.project_id,
    milestoneDefault,
    ganttDefault,
    calendarDefault,
  ]);

  const loadTimelineActions = (project_id) => {
    SecureFetch(
      `${config.url.API_GET_TIMELINE_ACTIONS}?project_id=${project_id}`,
    )
      .then((response) => response.json())
      .then((actions) => {
        setActions(actions);
      })
      .catch((error) => console.error(error));
  };

  useEffect(() => {
    loadTimelineActions(props.elementData?.project_id);
  }, [props.elementData?.project_id]);

  useEffect(() => {
    setRelevantActionsVisible(defaultRelevantActionsView);
  }, [
    defaultRelevantActionsView,
    userContext.user?.user,
    props.elementData?.project_id,
  ]);

  return (
    <div>
      <div className="project-header">
        <h2>{props.elementData?.display_name || props.elementData?.title}</h2>
      </div>
      {userContext.user?.role !== USERTYPES.ADMIN && relevantActionsVisible && (
        <>
          <div className="checkbox-container">
            <h3>Relevant Actions</h3>
            <div className="timeline-box">
              <Checkbox
                toggle
                className="timeline-checkbox"
                label="Relevant Actions"
                checked={relevantActionsVisible}
                onChange={(_, { checked }) =>
                  setRelevantActionsVisible(checked)
                }
              />
            </div>
          </div>
          <UpcomingActions
            projectName={
              props.elementData.display_name || props.elementData.title
            }
            projectId={props.elementData.project_id}
            semesterName={props.elementData.semester_name}
            actions={actions.filter(
              (action) => action.action_target !== "break_period",
            )}
            reloadTimelineActions={() => {
              loadTimelineActions(props.elementData?.project_id);
            }}
          />
        </>
      )}
      <div className="checkbox-container">
        <h3>All Actions</h3>{" "}
        <TimelineCheckboxes
          projectId={props.elementData.project_id}
          role={userContext.user?.role}
          setMilestoneVisible={setMilestoneVisible}
          setGanttVisible={setGanttVisible}
          setCalendarVisible={setCalendarVisible}
          milestoneVisible={milestoneVisible}
          ganttVisible={ganttVisible}
          calendarVisible={calendarVisible}
          relevantActionsVisible={relevantActionsVisible}
          setRelevantActionsVisible={setRelevantActionsVisible}
        />
      </div>
      {milestoneVisible && (
        <div className="timeline-action-block">
          <h3>Milestones</h3>
          <ActionElements
            projectName={
              props.elementData.display_name || props.elementData.title
            }
            projectId={props.elementData.project_id}
            semesterName={props.elementData.semester_name}
            actions={actions.filter(
              (action) => action.action_target !== "break_period",
            )}
            reloadTimelineActions={() => {
              loadTimelineActions(props.elementData?.project_id);
            }}
          />
        </div>
      )}{" "}
      {ganttVisible && (
        <div className="timeline-action-block">
          <div className="timeline-action-block">
            <Suspense fallback={<div>Loading Gantt Chart...</div>}>
              <GanttChart
                projectName={
                  props.elementData.display_name || props.elementData.title
                }
                projectId={props.elementData.project_id}
                semesterName={props.elementData.semester_name}
                projectStart={props.elementData.start_date}
                projectEnd={props.elementData.end_date}
                actions={actions.map((action) => {
                  if (action.action_target === "break_period") {
                    return { ...action, state: "purple" };
                  }
                  return action;
                })}
                isOpen={ganttVisible}
                reloadTimelineActions={() => {
                  loadTimelineActions(props.elementData?.project_id);
                }}
              />
            </Suspense>
          </div>
        </div>
      )}
      {calendarVisible && (
        <div className="timeline-action-block">
          <div className="timeline-action-block">
            <Calendar
              projectName={
                props.elementData.display_name || props.elementData.title
              }
              projectId={props.elementData.project_id}
              semesterName={props.elementData.semester_name}
              reloadTimelineActions={() => {
                loadTimelineActions(props.elementData?.project_id);
              }}
              actions={actions.map((action) => {
                if (action.action_target === "break_period") {
                  return { ...action, state: "purple" };
                }
                return action;
              })}
              initialDate={new Date()}
            />
          </div>
        </div>
      )}
    </div>
  );
}
