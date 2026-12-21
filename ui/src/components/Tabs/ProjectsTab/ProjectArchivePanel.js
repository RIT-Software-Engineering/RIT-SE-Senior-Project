import DatabaseTableEditor from "../../shared/editors/DatabaseTableEditor";
import { config, USERTYPES } from "../../util/functions/constants";
import React, { useState, useContext } from "react";
import { SecureFetch } from "../../util/functions/secureFetch";
import { slugify } from "../../util/functions/utils";
import { UserContext } from "../../util/functions/UserContext";
import HoverButton from "../../util/components/HoverButton";

/**
 * Represents an archived project in the Admin Tab -> Archive Editor
 * @param props
 *      Notable props: newArchive, indicates whether a project has been added to archives or not
 */
export default function ProjectArchivePanel(props) {
  const [archiveStatus, setArchiveStatus] = useState(null);
  const newArchive =
    archiveStatus?.project === props.project
      ? archiveStatus.isNew
      : !props.project?.has_archive;
  const setNewArchive = (isNew) =>
    setArchiveStatus({ project: props.project, isNew });
  const { user } = useContext(UserContext);
  const isStudent = user?.role === USERTYPES.STUDENT;
  const canEdit =
    !props.viewOnly &&
    (user?.role === USERTYPES.ADMIN || props.canEditProject === true);
  const [errors, setErrors] = useState([]);

  const emptyArchive = {
    archive_id: "",
    project_id: "",
    title: "",
    team_name: "",
    members: "",
    sponsor: "",
    coach: "",
    poster_thumb: "",
    poster_full: "",
    archive_image: "",
    synopsis: "",
    video: "",
    name: "",
    dept: "",
    start_date: "",
    end_date: "",
    keywords: "",
    url_slug: "",
    url: "",
    inactive: "",
    locked: "",
  };
  const [initialState, setInitialState] = useState(emptyArchive);

  // Generate a unique URL slug by checking existing archives
  const generateUniqueSlug = async (baseTitle) => {
    if (!baseTitle) return "";

    const baseSlug = slugify(baseTitle);

    try {
      // Fetch existing archives with proper parameters to avoid datatype mismatch
      const response = await SecureFetch(
        `${config.url.API_GET_ARCHIVES}?resultLimit=1000&offset=0&slugsOnly=true`,
      );
      const data = await response.json();

      // Handle both array and object responses
      const archiveList = Array.isArray(data)
        ? data
        : data.projects
          ? data.projects
          : [];

      // Get all existing URL slugs
      const existingSlugs = archiveList
        .map((archive) => archive?.url_slug)
        .filter(Boolean);

      // If base slug doesn't exist, return it
      if (!existingSlugs.includes(baseSlug)) {
        return baseSlug;
      }

      // Find next available numbered slug
      let counter = 2;
      let uniqueSlug = `${baseSlug}${counter.toString().padStart(2, "0")}`;

      while (existingSlugs.includes(uniqueSlug)) {
        counter++;
        uniqueSlug = `${baseSlug}${counter.toString().padStart(2, "0")}`;
      }

      return uniqueSlug;
    } catch (error) {
      console.error("Error generating unique slug:", error);
      // Fallback to basic slug with timestamp if API fails
      return `${baseSlug}-${Date.now()}`;
    }
  };

  const getArchivePreviewUrl = (endpoint, filename) => {
    if (typeof filename !== "string") return null;

    const name = filename.trim();
    if (!name || ["null", "undefined"].includes(name.toLowerCase())) {
      return null;
    }

    return `${endpoint}?fileName=${encodeURIComponent(name)}`;
  };

  const loadArchiveData = async () => {
    const project = props.project;
    const id = encodeURIComponent(project.project_id);
    const get = (url) => SecureFetch(url).then((response) => response.json());
    const [archive] = await get(
      `${config.url.API_GET_ARCHIVE_FROM_PROJECT}?project_id=${id}`,
    );

    if (archive) {
      setNewArchive(false);
      const fields = {
        ...Object.fromEntries(
          Object.keys(emptyArchive).map((key) => [key, archive[key] ?? ""]),
        ),
        url: `${window.location.origin}/projects/${archive.url_slug}`,
        inactive: archive.inactive !== "",
        locked: archive.locked !== "",
      };
      setInitialState(fields);
      return fields;
    }

    const [slug, members, dates, sponsors] = await Promise.all([
      generateUniqueSlug(project.title),
      get(`${config.url.API_GET_PROJECT_MEMBERS}?project_id=${id}`),
      project.semester
        ? get(
            `${config.url.API_GET_START_AND_END_DATE}/?semester=${encodeURIComponent(project.semester)}`,
          )
        : [],
      get(`${config.url.API_GET_PROJECT_SPONSOR}/?project_id=${id}`),
    ]);
    const names = (type) =>
      members
        .filter((member) => member.type === type)
        .map((member) => `${member.fname} ${member.lname}`);

    setNewArchive(true);
    const fields = {
      ...emptyArchive,
      project_id: project.project_id,
      title: project.title,
      team_name: project.display_name,
      url_slug: slug,
      url: `${window.location.origin}/projects/${slug}`,
      inactive: false,
      locked: false,
      members: names(USERTYPES.STUDENT),
      coach: names(USERTYPES.COACH),
      start_date: dates[0]?.start_date ?? "",
      end_date: dates[0]?.end_date ?? "",
      dept: dates.length ? "SE" : "",
      sponsor: sponsors.length
        ? `${sponsors[0].fname} ${sponsors[0].lname}`
        : "",
    };
    setInitialState(fields);
    return fields;
  };

  let submissionModalMessages;
  if (newArchive) {
    submissionModalMessages = {
      SUCCESS: "The website was created.",
      FAIL: "We were unable to create the website.",
    };
  } else {
    submissionModalMessages = {
      SUCCESS: "The website has been updated.",
      FAIL: "We were unable to update to website.",
    };
  }

  let submitRouter;
  if (newArchive) {
    submitRouter = config.url.API_POST_CREATE_ARCHIVE_STUDENT;
  } else {
    submitRouter = config.url.API_POST_EDIT_ARCHIVE_STUDENT;
  }

  let formFieldArray = [
    {
      type: "input",
      label: "Team Name",
      placeholder: "Team Name",
      name: "team_name",
      disabled:
        user?.role !== USERTYPES.ADMIN ||
        ((initialState.locked || initialState.inactive) && isStudent),
    },
    {
      type: "input",
      label: "Project Keywords",
      placeholder: "Keywords",
      name: "keywords",
      disabled: (initialState.locked || initialState.inactive) && isStudent,
      required: true,
    },
    {
      type: "upload",
      label: "Poster - PNG files only, max size 30MB",
      accept: ".png",
      name: "poster_full",
      disabled: (initialState.locked || initialState.inactive) && isStudent,
      previewLabel: initialState.poster_full
        ? "Current Poster"
        : "Current Poster Thumbnail",
      previewType: "image",
      previewUrl: getArchivePreviewUrl(
        config.url.API_GET_ARCHIVE_POSTER,
        initialState.poster_full || initialState.poster_thumb,
      ),
    },
    {
      type: "upload",
      label: "Archive Image - PNG files only, max size 30MB",
      accept: ".png",
      name: "archive_image",
      disabled: (initialState.locked || initialState.inactive) && isStudent,
      previewLabel: "Current Archive Image",
      previewType: "image",
      previewUrl: getArchivePreviewUrl(
        config.url.API_GET_ARCHIVE_IMAGE,
        initialState.archive_image,
      ),
    },
    {
      type: "textArea",
      label: "Synopsis",
      placeholder: "Synopsis",
      name: "synopsis",
      disabled: (initialState.locked || initialState.inactive) && isStudent,
      required: true,
    },
    {
      type: "upload",
      label: "Video - MP4 files only, max size 300MB",
      accept: ".mp4",
      name: "video",
      disabled: (initialState.locked || initialState.inactive) && isStudent,
      previewLabel: "Current Video",
      previewType: "video",
      previewUrl: getArchivePreviewUrl(
        config.url.API_GET_ARCHIVE_VIDEO,
        initialState.video,
      ),
    },
    {
      type: "link",
      label: "URL",
      name: "url",
      href: !newArchive ? initialState.url : null,
    },
    {
      type: "checkbox",
      label: "Inactive - Not Displayed On Public Site",
      placeholder: "locked",
      name: "inactive",
      disabled: isStudent,
    },
    {
      type: "checkbox",
      label: "Locked - Unable To Edit",
      placeholder: "locked",
      name: "locked",
      disabled: isStudent,
    },
  ];

  // Validation functions
  const validateForm = (data) => {
    const errorsFound = [];

    // Required field validations
    // Keywords
    if (!data.keywords?.trim()) {
      errorsFound.push({
        name: "keywords",
        message: "Keywords must be provided",
      });
    }

    // Synopsis
    if (!data.synopsis?.trim()) {
      errorsFound.push({
        name: "synopsis",
        message: "Synopsis must be provided",
      });
    }

    return errorsFound;
  };

  const preSubmit = (data) => {
    const validationErrors = validateForm(data);
    setErrors(validationErrors);

    if (validationErrors.length > 0) {
      return null;
    }

    setErrors([]);
    return data;
  };

  return (
    <>
      {canEdit && (
        <HoverButton
          content={
            newArchive
              ? "Create Public Project Profile"
              : "Edit Public Project Profile"
          }
        >
          <DatabaseTableEditor
            beforeOpen={loadArchiveData}
            initialState={initialState}
            submissionModalMessages={submissionModalMessages}
            submitRoute={submitRouter}
            formFieldArray={formFieldArray}
            header={newArchive ? "Create Website" : "Edit Website"}
            button={newArchive ? "plus" : "edit"}
            callback={(success) => {
              if (success) {
                setNewArchive(false);
              }
            }}
            viewOnly={props.viewOnly}
            preSubmit={preSubmit}
            errors={errors}
          />
        </HoverButton>
      )}
    </>
  );
}
