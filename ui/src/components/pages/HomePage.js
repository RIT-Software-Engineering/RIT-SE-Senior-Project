import React, { useState, useEffect } from "react";
import { useHistory, useRouteMatch } from "react-router-dom";
import { Icon, Container } from "semantic-ui-react";
import { motion, AnimatePresence } from "framer-motion";
import { config } from "../util/functions/constants";
import { SecureFetch } from "../util/functions/secureFetch";
import InnerHTML from "dangerously-set-html-content";
import uiConfig from "../../config/uiConfig";
import ProjectCard from "../shared/ProjectCard.js";
import ProjectModal from "../shared/ProjectModal.js";
import "./../../css/components/pages/Homepage.css";
import "./../../css/components/pages/ProjectsPage.css";
import "../../css/components/shared/projectCard.css";

const PROJECTS_PER_SLIDE = 3;

function HomePage() {
  const [projects, setProjects] = useState([]);
  const [featuredProjects, setFeaturedProjects] = useState([]);
  const [currentProjects, setCurrentProjects] = useState([]);
  const [homeHtml, setHomeHtml] = useState("");
  const [secondaryInfoPanelLeftHTML, setSecondaryInfoPanelLeftHTML] =
    useState("");
  const [secondaryInfoPanelRightHTML, setSecondaryInfoPanelRightHTML] =
    useState("");
  const [currentProjectsHTML, setCurrentProjectsHTML] = useState("");
  const [additionalInfoPanelHTML, setAdditionalInfoPanelHTML] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentProjectSlide, setCurrentProjectSlide] = useState(0);
  const [featuredProjectSlide, setFeaturedProjectSlide] = useState(0);
  const [currentSlideDirection, setCurrentSlideDirection] = useState(1);
  const [featuredSlideDirection, setFeaturedSlideDirection] = useState(1);
  const [featuredAnimationPlaying, setFeaturedAnimationPlaying] =
    useState(false);
  const [currentAnimationPlaying, setCurrentAnimationPlaying] = useState(false);

  const totalFeaturedSlides = featuredProjects.length;

  const history = useHistory();
  const { url } = useRouteMatch();

  const handleBrowseAllProjectsClick = () => {
    history.push(`${url}projects`);
    window.scrollTo(0, 0);
  };

  const currentSlideAnimations = {
    enter: (direction) => ({
      x: direction > 0 ? 150 : -150,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      x: direction > 0 ? -150 : 150,
      opacity: 0,
    }),
  };

  const featuredCardAnimations = {
    enter: ({ direction }) => {
      return {
        opacity: 0,
        x: direction === 1 ? 250 : -250,
        rotateY: direction === 1 ? -175 : 175,
        scale: 0.8,
      };
    },
    center: ({ index }) => {
      return {
        opacity: 1,
        x: 0,
        rotateY:
          featuredProjectsPerSlide === 1
            ? 0
            : index === 0
              ? 25
              : index === 2
                ? -25
                : 0,
        scale: index === 1 || featuredProjectsPerSlide === 1 ? 1 : 0.9,
        transition: {
          duration: 0.65,
          ease: [0.25, 1, 0.5, 1],
        },
      };
    },
    exit: (custom) => {
      const direction = custom?.direction ?? custom;
      const index = custom?.index;
      return {
        opacity: 0,
        x: direction === 1 ? -250 : 250,
        rotateY: direction === 1 ? 90 : -90,
        scale: index != 1 || featuredProjectsPerSlide === 1 ? 1.5 : 0.9,
        transition: {
          duration: 0.5,
          ease: [0.25, 1, 0.5, 1],
        },
      };
    },
  };

  const [featuredProjectsPerSlide, setFeaturedProjectsPerSlide] = useState(
    window.innerWidth <= 1200 || totalFeaturedSlides <= 3
      ? 1
      : PROJECTS_PER_SLIDE,
  );
  const [currentProjectsPerSlide, setCurrentProjectsPerSlide] = useState(
    window.innerWidth <= 750
      ? 1
      : window.innerWidth <= 1200
        ? 1
        : PROJECTS_PER_SLIDE,
  );
  console.log(totalFeaturedSlides);

  useEffect(() => {
    const handleResize = () => {
      const newFeaturedProjectsPerSlide =
        window.innerWidth <= 1200 || totalFeaturedSlides <= 3
          ? 1
          : PROJECTS_PER_SLIDE;

      setFeaturedProjectsPerSlide(newFeaturedProjectsPerSlide);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [featuredProjectsPerSlide, totalFeaturedSlides]);

  useEffect(() => {
    const handleResize = () => {
      const newCurrentProjectsPerSlide =
        window.innerWidth <= 850
          ? 1
          : window.innerWidth <= 1200
            ? 2
            : PROJECTS_PER_SLIDE;

      setCurrentProjectsPerSlide(newCurrentProjectsPerSlide);

      setCurrentProjectSlide((prev) => {
        return Math.floor(
          (prev * currentProjectsPerSlide) / newCurrentProjectsPerSlide,
        );
      });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [currentProjectsPerSlide]);

  const totalCurrentSlides = Math.ceil(
    currentProjects.length / currentProjectsPerSlide,
  );
  const visibleCurrentProjects = currentProjects.slice(
    currentProjectSlide * currentProjectsPerSlide,
    (currentProjectSlide + 1) * currentProjectsPerSlide,
  );

  const visibleFeaturedProjects =
    featuredProjects.length === 0
      ? []
      : featuredProjectsPerSlide === 1
        ? [featuredProjects[featuredProjectSlide % featuredProjects.length]]
        : featuredProjects.length === 1
          ? [null, featuredProjects[0], null]
          : featuredProjects.length === 2
            ? [
                featuredProjects[(featuredProjectSlide + 1) % 2],
                featuredProjects[featuredProjectSlide % 2],
                null,
              ]
            : featuredProjects.length > 0
              ? Array.from(
                  {
                    length: Math.min(
                      featuredProjectsPerSlide,
                      featuredProjects.length,
                    ),
                  },
                  (_, i) =>
                    featuredProjects[
                      (featuredProjectSlide + i) % featuredProjects.length
                    ],
                )
              : [];

  const disableFeaturedArrows = totalFeaturedSlides <= featuredProjectsPerSlide;
  const disableCurrentArrows = totalCurrentSlides <= 1;

  /*
   * When the page initially loads, fetches random featured archives.
   * The secureFetch after it is for getting the HTML from the database to display above exemplary projects.
   */
  useEffect(() => {
    SecureFetch(`${config.url.API_GET_ACTIVE_ARCHIVES}?resultLimit=1000&page=0`)
      .then((response) => {
        if (response.ok) {
          return response.json();
        } else {
          throw response;
        }
      })
      .then((data) => {
        setProjects(data.projects);
      })
      .catch((error) => {
        console.error(error);
      });

    SecureFetch(`${config.url.API_GET_HTML}?name=homePagePanel`)
      .then((response) => response.json())
      .then((htmlData) => {
        setHomeHtml(htmlData[0]?.html);
      });

    SecureFetch(`${config.url.API_GET_HTML}?name=secondaryInfoLeftPanel`)
      .then((response) => response.json())
      .then((htmlData) => {
        setSecondaryInfoPanelLeftHTML(htmlData[0]?.html);
      });

    SecureFetch(`${config.url.API_GET_HTML}?name=secondaryInfoRightPanel`)
      .then((response) => response.json())
      .then((htmlData) => {
        setSecondaryInfoPanelRightHTML(htmlData[0]?.html);
      });

    SecureFetch(`${config.url.API_GET_HTML}?name=currentProjectsPanel`)
      .then((response) => response.json())
      .then((htmlData) => {
        setCurrentProjectsHTML(htmlData[0]?.html);
      });

    SecureFetch(`${config.url.API_GET_HTML}?name=additionalInfoPanel`)
      .then((response) => response.json())
      .then((htmlData) => {
        setAdditionalInfoPanelHTML(htmlData[0]?.html);
      });
  }, []);

  useEffect(() => {
    SecureFetch(
      `${config.url.API_GET_ACTIVE_ARCHIVES}?resultLimit=1000&page=0&featured=${true}`,
    )
      .then((response) => {
        if (response.ok) {
          return response.json();
        } else {
          throw response;
        }
      })
      .then((data) => {
        setFeaturedProjects(data.projects);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  useEffect(() => {
    setCurrentProjects(getCurrentProjects(projects));
  }, [projects]);

  const getCurrentProjects = (projects) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return projects.filter((project) => {
      if (!project.end_date) return true;

      const endDate = new Date(`${project.end_date}T00:00:00`);
      return endDate >= today;
    });
  };

  return (
    <>
      <div className="homepage">
        <div className="content">
          <p className="page-title">
            Welcome to <span class="orange">{uiConfig.app.name}</span>
          </p>
          <div
            className="ui homepage-panel description"
            style={{ marginBottom: "-50px" }}
          >
            <div className="description">
              {homeHtml && (
                <InnerHTML html={homeHtml} className="overviewText" />
              )}
            </div>
          </div>

          {totalFeaturedSlides !== 0 && (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <div
                className="projects-carousel-wrapper"
                style={{ paddingTop: "75px", paddingBottom: "75px" }}
              >
                <div className="projects-carousel-content">
                  <button
                    className="pagination-arrow-left"
                    disabled={disableFeaturedArrows || featuredAnimationPlaying}
                    onClick={() => {
                      setFeaturedAnimationPlaying(true);
                      setFeaturedSlideDirection(-1);
                      setFeaturedProjectSlide(
                        (prev) =>
                          (prev - 1 + totalFeaturedSlides) %
                          totalFeaturedSlides,
                      );
                    }}
                  >
                    <Icon name="arrow alternate circle left outline" />
                  </button>

                  <div className="exemplary-projects-carousel">
                    <AnimatePresence
                      mode="popLayout"
                      initial={false}
                      custom={{ direction: featuredSlideDirection }}
                      onExitComplete={() => setFeaturedAnimationPlaying(false)}
                    >
                      {visibleFeaturedProjects.map((featuredProject, index) => {
                        if (!featuredProject) {
                          return (
                            <div
                              className={
                                index === 0
                                  ? "card-exemplary-left"
                                  : "card-exemplary-right"
                              }
                              style={{
                                visibility: "hidden",
                                pointerEvents: "none",
                              }}
                            ></div>
                          );
                        }
                        const key = featuredProject.archive_id;

                        let cardClass;
                        if (featuredProjectsPerSlide === 1) {
                          cardClass = "card-exemplary";
                        } else {
                          cardClass =
                            index === 0
                              ? "card-exemplary-left"
                              : index === 2
                                ? "card-exemplary-right"
                                : "card-exemplary";
                        }

                        return (
                          <motion.div
                            layout="position"
                            key={key}
                            custom={{
                              direction: featuredSlideDirection,
                              index,
                            }}
                            variants={featuredCardAnimations}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            style={{ transformStyle: "preserve-3d" }}
                          >
                            <ProjectCard
                              project={featuredProject}
                              onClick={() =>
                                setSelectedProject(featuredProject)
                              }
                              cardClass={cardClass}
                            />
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </div>

                  <button
                    className="pagination-arrow-right"
                    disabled={disableFeaturedArrows || featuredAnimationPlaying}
                    onClick={() => {
                      setFeaturedAnimationPlaying(true);
                      setFeaturedSlideDirection(1);
                      setFeaturedProjectSlide(
                        (prev) => (prev + 1) % totalFeaturedSlides,
                      );
                    }}
                  >
                    <Icon name="arrow alternate circle right outline" />
                  </button>
                </div>
                <div className="gradient-overlay-left"></div>
                <div className="gradient-overlay-right"></div>
              </div>
              <div
                className="ui header"
                style={{ marginTop: -40, marginBottom: 20 }}
              >
                {featuredProjectSlide + 1} of {totalFeaturedSlides}
              </div>
            </div>
          )}
        </div>

        {totalFeaturedSlides == 0 && <div style={{ padding: 30 }} />}

        <div className="ui invisible divider"></div>
        <div className="row secondaryInfoRow ui homepage-panel">
          <div class="secondaryInfoContainerLeft">
            {secondaryInfoPanelLeftHTML && (
              <InnerHTML
                html={secondaryInfoPanelLeftHTML}
                className="ui homepage-panel overviewText"
              />
            )}
          </div>

          <div class="secondaryInfoContainerRight">
            {secondaryInfoPanelRightHTML && (
              <InnerHTML
                html={secondaryInfoPanelRightHTML}
                className="ui homepage-panel overviewText outline"
              />
            )}
          </div>
        </div>
        <div className="ui invisible divider"></div>

        <Container>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {currentProjects.length !== 0 && (
              <>
                {currentProjectsHTML && (
                  <InnerHTML
                    html={currentProjectsHTML}
                    className="ui homepage-panel header"
                    style={{ paddingTop: 15, paddingBottom: 25 }}
                  />
                )}
                <div className="projects-carousel-wrapper">
                  <div className="current-projects-carousel">
                    <button
                      className="pagination-arrow-left-secondary"
                      disabled={disableCurrentArrows || currentAnimationPlaying}
                      onClick={() => {
                        if (totalCurrentSlides <= 1) return;
                        setCurrentAnimationPlaying(true);
                        setCurrentSlideDirection(-1);
                        setCurrentProjectSlide(
                          (prev) =>
                            (prev - 1 + totalCurrentSlides) %
                            totalCurrentSlides,
                        );
                      }}
                    >
                      <Icon name="arrow alternate circle left outline" />
                    </button>

                    <AnimatePresence
                      mode="wait"
                      custom={currentSlideDirection}
                      onExitComplete={() => setCurrentAnimationPlaying(false)}
                    >
                      <motion.div
                        className="current-projects-carousel"
                        key={currentProjectSlide}
                      >
                        {visibleCurrentProjects.map((currentProject, index) => (
                          <motion.div
                            key={currentProject.id}
                            custom={currentSlideDirection}
                            variants={currentSlideAnimations}
                            initial="enter"
                            whileInView="center"
                            viewport={{ once: true, amount: 0.5 }}
                            exit="exit"
                            transition={{
                              duration: 0.4,
                              ease: "easeInOut",
                              delay: index * 0.1,
                            }}
                          >
                            <ProjectCard
                              project={currentProject}
                              onClick={() => setSelectedProject(currentProject)}
                            />
                          </motion.div>
                        ))}
                      </motion.div>
                    </AnimatePresence>

                    <button
                      className="pagination-arrow-right-secondary"
                      disabled={disableCurrentArrows || currentAnimationPlaying}
                      onClick={() => {
                        setCurrentAnimationPlaying(true);
                        setCurrentSlideDirection(1);
                        setCurrentProjectSlide(
                          (prev) => (prev + 1) % totalCurrentSlides,
                        );
                      }}
                    >
                      <Icon name="arrow alternate circle right outline" />
                    </button>
                  </div>
                </div>
                <div
                  className="ui header"
                  style={{ marginTop: 20, marginBottom: 25 }}
                >
                  {currentProjectSlide + 1} of {totalCurrentSlides}
                </div>
              </>
            )}
            <div class="row">
              <button
                id="allProjectsBtn"
                class="button homepage-button"
                onClick={handleBrowseAllProjectsClick}
              >
                Browse All Projects
              </button>
            </div>

            <div className="ui invisible divider"></div>

            {additionalInfoPanelHTML && (
              <InnerHTML
                html={additionalInfoPanelHTML}
                className="ui homepage-panel"
                style={{ paddingTop: 15, textAlign: "center" }}
              />
            )}
          </div>

          <ProjectModal
            project={selectedProject}
            open={selectedProject !== null}
            onClose={() => setSelectedProject(null)}
          />
        </Container>
      </div>
    </>
  );
}

export default HomePage;
