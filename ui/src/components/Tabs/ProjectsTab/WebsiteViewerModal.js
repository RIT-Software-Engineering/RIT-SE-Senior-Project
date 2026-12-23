import React, { useState } from "react";
import { Button, Modal, Icon, Message, Header } from "semantic-ui-react";
import { config } from "../../util/functions/constants";
import { SecureFetch } from "../../util/functions/secureFetch";
import ErrorPage from "../../pages/ErrorPage";
import ProjectModal from "../../shared/ProjectModal";
import "./../../../css/components/tabs/website.css";

export default function WebsiteViewerModal(props) {
  const [archive, setArchive] = useState();
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [noArchiveFound, setNoArchiveFound] = useState(false);
  const [hasError, setHasError] = useState(false);

  const updateData = () => {
    setLoading(true);
    setNoArchiveFound(false);
    setHasError(false);
    setArchive(undefined);

    SecureFetch(
      `${config.url.API_GET_ARCHIVE_FROM_PROJECT}?project_id=${props.project?.project_id}`,
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then((archives) => {
        setLoading(false);
        if (archives && archives.length > 0) {
          setArchive(archives[0]);
          setNoArchiveFound(false);
        } else {
          setNoArchiveFound(true);
        }
      })
      .catch((error) => {
        setLoading(false);
        setHasError(true);
        setNoArchiveFound(false);
        console.error("Error fetching archive:", error);
      });
  };

  const handleClose = () => {
    setOpen(false);
    setArchive(null);
    setNoArchiveFound(false);
    setHasError(false);
  };

  /**
   * Component to display when no archive is found for the project
   */
  const NoArchiveFoundMessage = () => {
    return (
      <div className="website-archive-notfound">
        <div className="website-archive">
          <Icon
            name="bullhorn"
            size="huge"
            color="grey"
            className="website-archive-icon"
          />
          <Header as="h2" color="grey" className="website-archive-">
            No Archive Available
          </Header>
        </div>

        <Message info className="website-message-info">
          <Message.Header className="website-message-header">
            Archive Not Found
          </Message.Header>
          <div className="website-archive-message">
            <p className="website-archive-icon">
              This project doesn't have an archive or showcase materials
              available yet. Archives typically include project posters, videos,
              images, and detailed information about the project's scope, team,
              and outcomes.
            </p>
            <p className="website-message-description">
              Archives are usually created after project completion. If you wish
              to add an archive to this project, and are a member of the project
              team press the "+" button. If you are not a member of the project
              team, please contact the project coach to request an archive.
            </p>
          </div>
        </Message>
      </div>
    );
  };

  /**
   * Component to display while loading archive data
   */
  const LoadingMessage = () => {
    return (
      <div className="website-loading">
        <Icon
          loading
          name="spinner"
          size="huge"
          className="website-loading-icon"
        />
        <Header as="h3" color="grey" className="website-loading-header">
          Loading project archive...
        </Header>
        <p className="website-loading-wait">
          Please wait while we fetch the project details.
        </p>
      </div>
    );
  };

  return (
    <>
      <Button
        icon="bullhorn"
        onClick={() => {
          setOpen(true);
          updateData();
        }}
      />
      {archive ? (
        <ProjectModal project={archive} open={open} onClose={handleClose} />
      ) : (
        <Modal
          closeOnDimmerClick={false}
          className={"sticky"}
          closeIcon={true}
          header={`Viewing "${props.project.display_name || props.project.title}"`}
          open={open}
          onClose={handleClose}
          content={{
            content: loading ? (
              <LoadingMessage />
            ) : hasError ? (
              <ErrorPage />
            ) : noArchiveFound ? (
              <NoArchiveFoundMessage />
            ) : (
              <LoadingMessage />
            ),
          }}
          actions={[{ key: "Close", content: "Close", onClick: handleClose }]}
        />
      )}
    </>
  );
}
