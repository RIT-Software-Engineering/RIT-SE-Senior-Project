import { useState, useEffect } from "react";
import ProjectCard from "../shared/ProjectCard.js";
import ProjectModal from "../shared/ProjectModal.js";
import {
  Checkbox,
  Dropdown,
  Icon,
  Input,
  Pagination,
  Form,
} from "semantic-ui-react";
import { config } from "../util/functions/constants";
import { SecureFetch } from "../util/functions/secureFetch";
import { decode } from "html-entities";
import _ from "lodash";
import uiConfig from "../../config/uiConfig.js";
import "../../css/components/pages/ProjectsPage.css";
import "../../css/components/shared/projectCard.css";

const PROJECTS_PER_PAGE = 9;

/**
 * Projects page visible on main page of the website without signing in.
 **/
function ProjectsPage() {
  const [allProjects, setAllProjects] = useState([]);
  const [activePage, setActivePage] = useState(0);
  const [searchBarValue, setSearchBarValue] = useState("");
  const [availableSemesters, setAvailableSemesters] = useState([]);
  const [selectedSemesters, setSelectedSemesters] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedAward, setSelectedAward] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  useEffect(() => {
    getAllProjects();
  }, []);

  useEffect(() => {
    setSelectedSemesters(availableSemesters);
  }, [availableSemesters]);

  useEffect(() => {
    setActivePage(0);
  }, [selectedSemesters, selectedStatus, selectedAward, startDate, endDate]);

  const getAllProjects = () => {
    SecureFetch(`${config.url.API_GET_ACTIVE_ARCHIVES}?resultLimit=1000&page=0`)
      .then((response) => {
        if (response.ok) {
          return response.json();
        } else {
          throw response;
        }
      })
      .then((data) => {
        setAllProjects(data.projects);
      })
      .catch((error) => {
        console.error(error);
      });
  };

  let handleSearchChange = (e, { value }) => {
    // Input handling
    const input = value.replace(/[^a-zA-Z\d\s\-]/g, "");
    setSearchBarValue(input);
    setActivePage(0);
  };

  const decodeSynopsis = (synopsis) => {
    return decode(synopsis).replace(/\r\n|\r/g, "\n");
  };

  const filteredProjects = allProjects.filter((project) => {
    const projectStart = project.start_date
      ? new Date(`${project.start_date}T00:00:00`)
      : new Date(0);
    const projectEnd = project.end_date
      ? new Date(`${project.end_date}T00:00:00`)
      : new Date();

    const filterStart = startDate ? new Date(`${startDate}T00:00:00`) : null;
    const filterEnd = endDate ? new Date(`${endDate}T00:00:00`) : null;

    const matchesDateRange =
      (!filterStart || !projectEnd || projectEnd >= filterStart) &&
      (!filterEnd || (projectStart && projectStart <= filterEnd));

    const matchesAward =
      selectedAward === "any" ||
      selectedAward === "" ||
      project[uiConfig.awards[selectedAward]?.sqlName] === 1;
    const matchesStatus =
      selectedStatus === "any" ||
      selectedStatus === "" ||
      project.end_date == "" ||
      new Date(`${project.end_date}T00:00:00`) >
        new Date().setHours(0, 0, 0, 0);
    const matchesSearch =
      project.title?.toLowerCase().includes(searchBarValue.toLowerCase()) ||
      decodeSynopsis(project.synopsis)
        ?.toLowerCase()
        .includes(searchBarValue.toLowerCase()) ||
      project.keywords?.toLowerCase().includes(searchBarValue.toLowerCase()) ||
      new Date(project.start_date)
        .toLocaleDateString("en-US", {
          month: "long",
          year: "numeric",
          timeZone: "UTC",
        })
        .toLowerCase()
        .includes(searchBarValue.toLowerCase()) ||
      new Date(project.end_date)
        .toLocaleDateString("en-US", {
          month: "long",
          year: "numeric",
          timeZone: "UTC",
        })
        .toLowerCase()
        .includes(searchBarValue.toLowerCase());

    return matchesAward && matchesStatus && matchesSearch && matchesDateRange;
  });

  const sortedProjects = [...filteredProjects].sort((a, b) => {
    const dateA = a.start_date
      ? new Date(`${a.start_date}T00:00:00`)
      : new Date(0);
    const dateB = b.start_date
      ? new Date(`${b.start_date}T00:00:00`)
      : new Date(0);
    return dateB - dateA;
  });

  const totalPages = Math.ceil(sortedProjects.length / PROJECTS_PER_PAGE);

  const paginatedProjects = sortedProjects.slice(
    activePage * PROJECTS_PER_PAGE,
    (activePage + 1) * PROJECTS_PER_PAGE,
  );

  return (
    <>
      <div
        className="row"
        style={{
          display: "flex",
          justifyContent: "center",
          marginTop: "60px",
          gap: "15px",
        }}
      >
        <div className="page-title">Browse All</div>
        <div className="page-title page-title--orange">Projects</div>
      </div>

      <div className="ui invisible divider"></div>

      <div style={{ width: "100%", margin: "0 auto" }}>
        <div className="filter-header">
          <Input
            className="search-bar"
            placeholder="Search"
            icon={
              searchBarValue && (
                <Icon
                  name="close"
                  link
                  onClick={() => setSearchBarValue("")}
                ></Icon>
              )
            }
            value={searchBarValue}
            onChange={_.debounce(handleSearchChange, 500, {
              leading: true,
            })}
          />

          <div className="dropdown-filters">
            <Form style={{ display: "flex", flexDirection: "row", gap: 10 }}>
              <Form.Input
                className="date-filter"
                fluid
                label="Start Date"
                placeholder="MM/DD/YYYY"
                type="date"
                value={startDate}
                onChange={(e, { value }) => setStartDate(value)}
              />
              <Form.Input
                className="date-filter"
                fluid
                label="End Date"
                placeholder="MM/DD/YYYY"
                type="date"
                value={endDate}
                onChange={(e, { value }) => setEndDate(value)}
              />
            </Form>

            <select
              className="dropdown--orange"
              value={selectedAward}
              onChange={(e) => setSelectedAward(e.target.value)}
            >
              <option value="" disabled>
                Award
              </option>
              <option value="any">All</option>
              {Object.values(uiConfig.awards).map((award) => (
                <option key={award.id} value={award.id}>
                  {award.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="ui invisible divider"></div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        {paginatedProjects.length === 0 ? (
          <div style={{ textAlign: "center", paddingBottom: "50px" }}>
            <h1>No Matching Results</h1>
          </div>
        ) : (
          <div className="projects-grid">
            {paginatedProjects.map((project) => {
              return (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onClick={setSelectedProject}
                />
              );
            })}
          </div>
        )}

        <div className="project-pagination">
          <button
            className="pagination-arrow"
            disabled={activePage === 0}
            onClick={() => setActivePage((prev) => Math.max(0, prev - 1))}
          >
            <Icon name="arrow alternate circle left" />
          </button>

          {totalPages === 0 ? (
            <></>
          ) : (
            <div
              className="ui header"
              style={{ margin: "0", paddingRight: "3.5px" }}
            >
              {totalPages === 0 ? 0 : activePage + 1} of {totalPages}
            </div>
          )}

          <button
            className="pagination-arrow"
            disabled={activePage >= totalPages - 1}
            onClick={() =>
              setActivePage((prev) => Math.min(totalPages - 1, prev + 1))
            }
          >
            <Icon name="arrow alternate circle right" />
          </button>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        open={selectedProject !== null}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}

export default ProjectsPage;
