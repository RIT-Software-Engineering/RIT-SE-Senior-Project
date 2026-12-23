import { Modal, Icon, Pagination, Button } from "semantic-ui-react";
import ProfileCircle from "../util/components/ProfileCircle.js";
import { useParams, Link } from "react-router-dom";
import { config } from "../util/functions/constants";
import { getFormattedDate } from "../util/functions/utils";
import { decode } from "html-entities";
import uiConfig from "../../config/uiConfig.js";
import "../../css/components/shared/projectModal.css";
import { act, useState } from "react";

const basePosterURL = `${config.url.API_GET_ARCHIVE_POSTER}?fileName=`;
const baseArchiveURL = `${config.url.API_GET_ARCHIVE_IMAGE}?fileName=`;
const baseProjectURL = `${config.url.BASE_URL}/projects/`;
const baseVideoURL = `${config.url.API_GET_ARCHIVE_VIDEO}?fileName=`;

function ProjectModal({ project, open, onClose }) {
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [posterOpen, setPosterOpen] = useState(false);
  const [imageOpen, setImageOpen] = useState(false);

  if (!project) return null;

  const listNames = (nameString) => {
    if (!nameString) return "";
    return nameString
      .split(",")
      .map((name) => name.trim())
      .filter((name) => name);
  };

  const decodeSynopsis = (synopsis) => {
    return decode(synopsis).replace(/\r\n|\r/g, "\n");
  };

  let generateProfiles = (stringUsers, isStudent = true) => {
    if (!stringUsers) return [];
    return (
      <div className="exemplary-generate-profile">
        {listNames(stringUsers).map((user, idx) => (
          <ProfileCircle
            key={idx}
            name={user}
            showFullName
            size="tiny"
            isStudent={isStudent}
          />
        ))}
      </div>
    );
  };

  const mediaItems = [
    project.poster_thumb
      ? {
          type: "image",
          src: [`${basePosterURL}${project.poster_thumb}`],
          onClick: () => setPosterOpen(true),
          onError: (e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = uiConfig.logoPath;
          },
        }
      : { type: "image", src: [`${uiConfig.logoPath}`] },
    ...(project.archive_image && project.archive_image !== "null"
      ? [
          {
            type: "image",
            src: `${baseArchiveURL}${project.archive_image}`,
            onClick: () => setImageOpen(true),
          },
        ]
      : []),
    ...(project.video && project.video !== "null"
      ? [{ type: "video", src: `${baseVideoURL}${project.video}` }]
      : []),
  ];

  const awards = Object.values(uiConfig.awards).filter(
    (award) => project[award.sqlName] === 1,
  );

  console.log(project.team_name);

  return (
    <>
      <Modal
        className="project-modal"
        open={open}
        closeIcon={true}
        onClose={() => {
          onClose();
          setCarouselIndex(0);
          setPosterOpen(false);
          setImageOpen(false);
        }}
      >
        <Modal.Header
          style={{
            display: "flex",
            justifyContent: "space-between",
            border: "transparent",
            paddingBottom: "20px",
          }}
        >
          <div className="project-modal-title">{project.title}</div>
          <span>
            {project.start_date && getFormattedDate(project.start_date)}
            {project.end_date && <> - {getFormattedDate(project.end_date)}</>}
          </span>
        </Modal.Header>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            {awards.map((award) => (
              <div
                className="short-award-ribbon"
                style={{
                  backgroundColor: award.color,
                }}
              >
                <div className="ui header" style={{ color: award.textColor }}>
                  {award.name}
                </div>
              </div>
            ))}
          </div>

          <div>
            {mediaItems[carouselIndex]?.type === "image" ? (
              <img
                src={mediaItems[carouselIndex].src}
                onError={mediaItems[carouselIndex].onError}
                onClick={mediaItems[carouselIndex].onClick}
              />
            ) : (
              <div>
                <video
                  key={mediaItems[carouselIndex]?.src}
                  controls
                  width="300px"
                >
                  <source
                    src={mediaItems[carouselIndex]?.src}
                    type="video/mp4"
                  />
                </video>
              </div>
            )}
          </div>

          {mediaItems.length > 1 && (
            <Pagination
              className="project-pagination media"
              activePage={carouselIndex + 1}
              totalPages={mediaItems.length}
              onPageChange={(e, { activePage }) => {
                setCarouselIndex(activePage - 1);
              }}
              prevItem={{
                content: <Icon name="arrow alternate circle left" />,
                className: "pagination-arrow",
              }}
              nextItem={{
                content: <Icon name="arrow alternate circle right" />,
                className: "pagination-arrow",
              }}
              firstItem={null}
              lastItem={null}
            />
          )}
        </div>

        <Modal.Content>
          <div>
            <div className="info-row" style={{ paddingBottom: "0px" }}>
              {project.team_name &&
              project.team_name !== "" &&
              project.team_name !== "null" ? (
                <div className="ui small header">By {project.team_name}:</div>
              ) : (
                <div className="ui small header">By:</div>
              )}
              {generateProfiles(project.members, true)}
            </div>
            {project.sponsor &&
              project.sponsor !== "" &&
              project.sponsor !== "null" && (
                <div className="info-row" style={{ paddingBottom: "15px" }}>
                  <div className="ui small header">Sponsor:</div>
                  {project.sponsor}
                </div>
              )}
            {project.coach &&
              project.coach !== "" &&
              project.coach !== "null" && (
                <div className="info-row">
                  <div className="ui small header">Faculty Coach:</div>
                  {generateProfiles(project.coach, false)}
                </div>
              )}

            {project.synopsis &&
              project.synopsis !== "" &&
              project.sypnosis !== "null" && (
                <div style={{ marginTop: "5px" }}>
                  {decodeSynopsis(project.synopsis)}
                </div>
              )}

            {project.keywords &&
              project.keywords !== "" &&
              project.keywords !== "null" && (
                <>
                  <div className="ui small header">Keywords</div>
                  <div className="info-row">{project?.keywords}</div>
                </>
              )}
            {
              // display project page link if slug has been defined
              project.url_slug !== null && project?.url_slug !== "" && (
                <div style={{ marginTop: "5px" }}>
                  <Link to={`/projects/${project.url_slug}`}>
                    {`${baseProjectURL}${project.url_slug}`}
                  </Link>
                </div>
              )
            }
          </div>
        </Modal.Content>
      </Modal>
      <Modal
        closeOnDimmerClick={false}
        className={"sticky"}
        closeIcon={true}
        size={"large"}
        open={posterOpen}
        onClose={() => setPosterOpen(false)}
        onOpen={() => setPosterOpen(true)}
      >
        <Modal.Content>
          {project?.poster_full === null || project?.poster_full === "" ? (
            <img
              className="ui fluid image"
              src={`${basePosterURL}${project?.poster_thumb}`}
              alt={project?.title + " Senior Project Full Size Poster"}
            />
          ) : (
            <img
              className="ui fluid image"
              src={`${basePosterURL}${project?.poster_full}`}
              alt={[project]?.title + " Senior Project Thumbnail Poster"}
            />
          )}
        </Modal.Content>
        <Modal.Actions>
          <Button onClick={() => setPosterOpen(false)}>Close</Button>
        </Modal.Actions>
      </Modal>
      <Modal
        closeOnDimmerClick={false}
        className={"sticky"}
        closeIcon={true}
        size={"large"}
        open={imageOpen}
        onClose={() => setImageOpen(false)}
        onOpen={() => setImageOpen(true)}
      >
        <Modal.Content>
          <img
            className="ui fluid image"
            src={`${baseArchiveURL}${project?.archive_image}`}
            alt={project?.title + " Senior Project Image"}
          />
        </Modal.Content>
        <Modal.Actions>
          <Button onClick={() => setImageOpen(false)}>Close</Button>
        </Modal.Actions>
      </Modal>
    </>
  );
}

export default ProjectModal;
