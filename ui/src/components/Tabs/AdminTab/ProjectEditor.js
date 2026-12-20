import React, { useState, useEffect } from "react";
import { Accordion } from "semantic-ui-react";
import Proposals from "../ProjectsTab/Proposals";
import { config } from "../../util/functions/constants";
import { SecureFetch } from "../../util/functions/secureFetch";

/**
 * This is the project accordion builder inside the admin tab.
 * */
export default function ProjectEditor(props) {
  const [proposalData, setProposalData] = useState({});
  const [activeCoaches, setActiveCoaches] = useState([]);
  const [activeSponsors, setActiveSponsors] = useState([]);
  const [userProjects, setUserProjects] = useState([]);
  let semesters = {};

  if (!!props.semesterData) {
    semesters = {};
    props.semesterData.forEach(
      (semester) => (semesters[semester.semester_id] = semester),
    );
  }

  const content = () => {
    return Object.keys(proposalData)
      .sort()
      .reverse()
      .map((semester_id) => {
        return (
          <Proposals
            key={semester_id}
            proposalData={proposalData[semester_id]}
            semester={semesters[semester_id] || null}
            semesterData={props.semesterData}
            viewOnly={props.viewOnly}
            viewOnlyArchive={props.viewOnlyArchive}
            activeCoaches={activeCoaches}
            activeSponsors={activeSponsors}
            callback={getProjectInformation}
            isAllProjectsView={true}
            userProjects={userProjects}
          />
        );
      });
  };

  const getProjectInformation = () => {
    SecureFetch(config.url.API_GET_PROJECTS)
      .then((response) => response.json())
      .then((proposals) => {
        const groupedProposalData = {};
        proposals.forEach((proposal) => {
          if (groupedProposalData[proposal.semester]) {
            groupedProposalData[proposal.semester].push(proposal);
          } else {
            groupedProposalData[proposal.semester] = [proposal];
          }
        });
        setProposalData(groupedProposalData);
      })
      .catch((error) => {
        alert("Failed to get proposal data " + error);
      });

    // Get user's projects for permission checking
    SecureFetch(config.url.API_GET_MY_PROJECTS)
      .then((response) => response.json())
      .then((projects) => {
        setUserProjects(projects);
      })
      .catch((error) => {
        console.error("Failed to get user projects:", error);
      });

    SecureFetch(config.url.API_GET_ACTIVE_COACHES)
      .then((response) => response.json())
      .then((coaches) => {
        setActiveCoaches(coaches);
      });

    SecureFetch(config.url.API_GET_ALL_SPONSORS)
      .then((response) => response.json())
      .then((sponsors) => {
        setActiveSponsors(sponsors.sponsors);
      });
  };

  const [expanded, setExpanded] = useState(false);
  const visible = props.noAccordion || expanded;

  useEffect(() => {
    if (visible) getProjectInformation();
  }, [visible]);

  return props.noAccordion ? (
    content()
  ) : (
    <Accordion
      fluid
      styled
      onTitleClick={() => setExpanded((value) => !value)}
      panels={[
        {
          key: "projectEditor",
          title: props.viewOnly ? "Project Viewer" : "Project",
          active: expanded,
          content: { content: expanded ? content() : null },
        },
      ]}
    />
  );
}
