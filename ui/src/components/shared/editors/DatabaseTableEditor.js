import React, { useState, useEffect, useRef } from "react";
import Form from "semantic-ui-react/dist/commonjs/collections/Form";
import Button from "semantic-ui-react/dist/commonjs/elements/Button";

import {
  Dropdown,
  Label,
  Modal,
  Message,
  MessageHeader,
  MessageList,
  Icon,
  Progress,
} from "semantic-ui-react";
import { SecureUpload } from "../../util/functions/secureFetch";
import PhoneInput from "react-phone-number-input/input";
import us from "react-phone-number-input/locale/en";
import ReactCodeMirror from "@uiw/react-codemirror";
import { html } from "@codemirror/lang-html";
import { eclipseInit } from "@uiw/codemirror-theme-eclipse";
import QuestionBuilder from "./QuestionBuilder";
import "./../../../css/components/shared/profileModal.css";

const MODAL_STATUS = {
  SUCCESS: "success",
  FAIL: "fail",
  SUBMISSION_ERROR: "submission_error",
  CLOSED: false,
};

const modifiedEclipse = eclipseInit({ settings: { caret: "#000000" } });

export default function DatabaseTableEditor(props) {
  let initialState = props.initialState;
  let submissionModalMessages = props.submissionModalMessages;
  let submitRoute = props.submitRoute;
  let formFieldArray = props.formFieldArray;

  const [submissionModalOpen, setSubmissionModalOpen] = useState(
    MODAL_STATUS.CLOSED,
  );
  const [formData, setFormData] = useState(initialState);
  const [preparing, setPreparing] = useState(false);
  const [open, setOpen] = React.useState(false);
  const [errors, setErrors] = useState(props.errors ?? []);
  const [errorSubmitted, setErrorSubmitted] = useState(false);
  const ignoreNextChangeRef = useRef(false);
  const [showPreview, setShowPreview] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const formRef = useRef(null);
  const [formTouched, setFormTouched] = useState(false);
  const [readyToMark, setReadyToMark] = useState(false);
  const [justSaved, setJustSaved] = useState(false);
  const [unsavedModalOpen, setUnsavedModalOpen] = useState(false);
  const [pendingCloseAction, setPendingCloseAction] = useState(null);

  useEffect(() => {
    setFormData(initialState);
  }, [initialState]);
  useEffect(() => {
    setErrors(props.errors ?? []);
  }, [props.errors]);

  const generateModalFields = () => {
    switch (submissionModalOpen) {
      case MODAL_STATUS.SUCCESS:
        return {
          header: "Success",
          content: submissionModalMessages["SUCCESS"],
          actions: [
            { header: "Success!", content: "Close", positive: true, key: 0 },
          ],
        };
      case MODAL_STATUS.FAIL:
        return {
          header: "There was an issue...",
          content: submissionModalMessages["FAIL"],
          actions: [
            {
              header: "There was an issue",
              content: "Cancel",
              positive: true,
              key: 0,
            },
          ],
        };
      case MODAL_STATUS.SUBMISSION_ERROR:
        return {
          header: "Invalid Submission",

          content: (
            <div style={{ padding: "4px 20px 12px" }}>
              <p style={{ margin: "0 0 12px" }}>
                Please fix the following errors:
              </p>
              <ul
                style={{
                  margin: 0,
                  paddingLeft: "24px",
                  lineHeight: "1.6",
                }}
              >
                {errors.map((err) => (
                  <li key={err.name}>{err.message}</li>
                ))}
              </ul>
            </div>
          ),

          actions: [
            {
              header: "Submission Error",
              content: "Try again",
              positive: true,
              onClick: (event) => {
                setSubmissionModalOpen(MODAL_STATUS.CLOSED);
                setFormData(formRef.current || initialState);
                setOpen(true);
              },
              key: 0,
            },
          ],
        };
      default:
        return;
    }
  };

  const closeSubmissionModal = () => {
    switch (submissionModalOpen) {
      case MODAL_STATUS.SUCCESS:
        setErrors([]);
        setFormTouched(false);
        setReadyToMark(false);
        setSubmissionModalOpen(MODAL_STATUS.CLOSED);
        setOpen(false);
        props.isOpenCallback?.(false);
        if (props.callback) props.callback(true);
        if (props.reload) props.reloadData();
        break;
      case MODAL_STATUS.FAIL:
        setErrors([]);
        setSubmissionModalOpen(MODAL_STATUS.CLOSED);
        if (props.callback) props.callback(false);
        break;
      case MODAL_STATUS.SUBMISSION_ERROR:
        setSubmissionModalOpen(MODAL_STATUS.CLOSED);
        break;
      default:
        console.error(`MODAL_STATUS of '${submissionModalOpen}' not handled`);
    }
  };

  function hasError(fieldName) {
    return errors?.some(
      (error) =>
        error.name === fieldName ||
        (error.elements && error.elements.includes(fieldName)),
    );
  }

  function handleCancel(event) {
    event?.preventDefault?.();
    requestClose();
  }

  const markFormAsTouched = () => {
    if (ignoreNextChangeRef.current) {
      ignoreNextChangeRef.current = false;
      return;
    }
    if (!props.viewOnly && readyToMark) {
      setFormTouched(true);
    }
  };

  const handleChange = (e, { name, value, checked, isActiveField }) => {
    const field = formFieldArray.find((f) => f.name === name);
    if (field && field.disabled) return;
    markFormAsTouched();

    if (errorSubmitted) {
      setErrors((prevErrors) => {
        let newErrors = [...prevErrors];
        if (
          (name === "action_target" &&
            (value === "peer_evaluation" ||
              value === "coach_announcement" ||
              value === "student_announcement")) ||
          (name === "type" && (value === "admin" || value === "coach"))
        ) {
          newErrors = newErrors.filter((error) => error.name !== "short_desc");
        } else if (name === "action_target" && value === "break_period") {
          newErrors = newErrors.filter((error) => error.name !== "page_html");
        }
        newErrors = newErrors.filter(
          (error) =>
            error.name !== name &&
            (!error.elements || !error.elements.includes(name)),
        );
        return newErrors;
      });
    }

    if (props.viewOnly) return;
    if (checked !== undefined) {
      value = isActiveField ? (checked ? "" : false) : checked;
    }
    const newFormData =
      props.preChange &&
      props.preChange(formData, name, value, checked, isActiveField, e);
    if (newFormData) {
      setFormData(newFormData);
    } else {
      let changedMap = {
        ...formData["changed_fields"],
        [name]: [initialState[name], value],
      };
      setFormData({ ...formData, changed_fields: changedMap, [name]: value });
    }
  };

  function handleUpload(event, name) {
    markFormAsTouched();
    let value = event.target.files[0];
    const newFormData =
      props.preChange && props.preChange(formData, name, value);
    if (newFormData) {
      setFormData(newFormData);
    } else {
      setFormData({ ...formData, [name]: value });
    }
  }

  const handleSubmit = async function (e) {
    e?.preventDefault?.();
    if (isUploading) return;

    let cleanedFormData = { ...formData };
    if (cleanedFormData.file_types) {
      cleanedFormData.file_types = cleanedFormData.file_types.replace(
        /\s+/g,
        "",
      );
    }

    const preparedData = props.preSubmit
      ? props.preSubmit(cleanedFormData)
      : cleanedFormData;

    if (preparedData === null) {
      formRef.current = cleanedFormData;
      setErrorSubmitted(true);
      setSubmissionModalOpen(MODAL_STATUS.SUBMISSION_ERROR);
      return;
    }

    // Copy data so serializing changed_fields doesn't mutate component state.
    const dataToSubmit = { ...preparedData };
    setErrorSubmitted(false);
    const body = new FormData();
    if (
      "changed_fields" in dataToSubmit &&
      typeof dataToSubmit.changed_fields === "object"
    ) {
      dataToSubmit.changed_fields = JSON.stringify(dataToSubmit.changed_fields);
    }
    Object.keys(dataToSubmit).forEach((key) => {
      const value =
        key === "dataOnSubmit"
          ? dataToSubmit[key] + new Date().toLocaleDateString()
          : dataToSubmit[key];
      body.append(key, value);
    });

    setIsUploading(true);
    setUploadProgress(0);
    try {
      const response = await SecureUpload(
        submitRoute,
        { method: "post", body },
        (progress) => setUploadProgress(progress),
      );
      if (response.status === 200) {
        ignoreNextChangeRef.current = true;
        setFormTouched(false);
        setReadyToMark(false);
        setJustSaved(true);
        setSubmissionModalOpen(MODAL_STATUS.SUCCESS);
        formRef.current = null;
      } else {
        setSubmissionModalOpen(MODAL_STATUS.FAIL);
        formRef.current = null;
      }
    } catch (error) {
      console.error(error);
      setSubmissionModalOpen(MODAL_STATUS.FAIL);
    } finally {
      setIsUploading(false);
    }
  };

  let fieldComponents = [];
  const requiresTypeFirst = formFieldArray.some(
    (f) => f.name === "action_target",
  );
  for (let i = 0; open && i < formFieldArray.length; i++) {
    let field = formFieldArray[i];
    if (field.hiddenWhen?.(formData)) continue;
    if (
      requiresTypeFirst &&
      !formData.action_target &&
      field.name !== "action_target"
    )
      continue;
    if (!field.hidden) {
      switch (field.type) {
        case "link":
          fieldComponents.push(
            <Form.Field key={field.name}>
              <label>{field.label}</label>
              {field.href && (
                <a
                  href={field.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: "block", overflowWrap: "anywhere" }}
                >
                  {formData[field.name]}
                </a>
              )}
            </Form.Field>,
          );
          break;
        case "input":
          if (
            (formData.action_target === "peer_evaluation" ||
              formData.action_target === "coach_announcement" ||
              formData.action_target === "student_announcement") &&
            (field.name === "file_types" ||
              field.name === "file_size" ||
              field.name === "short_desc")
          ) {
            break;
          } else if (
            formData.action_target === "break_period" &&
            (field.name === "file_types" || field.name === "file_size")
          ) {
            break;
          } else {
            if (field.name === "file_types" || field.name === "file_size") {
              fieldComponents.push(
                <Form.Field key={field.name}>
                  <Form.Input
                    label={field.label}
                    placeholder={field.placeholder}
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                    disabled={field.disabled}
                  />
                </Form.Field>,
              );
            } else {
              fieldComponents.push(
                <Form.Field
                  key={field.name}
                  required={field.required}
                  error={hasError(field.name)}
                >
                  <Form.Input
                    label={field.label}
                    placeholder={field.placeholder}
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                    disabled={field.disabled}
                    required={field.required}
                    error={hasError(field.name)}
                  />
                </Form.Field>,
              );
            }
          }
          break;
        case "phoneInput":
          fieldComponents.push(
            <Form.Field key={field.name} required={field.required}>
              <label>{field.label}</label>
              <PhoneInput
                onChange={(value) => {
                  handleChange(null, { name: field.name, value });
                }}
                value={formData[field.name]}
                labels={us}
                placeholder={field.placeholder}
                error={hasError(field.name)}
              />
            </Form.Field>,
          );
          break;
        case "date":
          fieldComponents.push(
            <Form.Field key={field.name} required={field.required}>
              <Form.Input
                label={field.label}
                type="date"
                placeholder={field.placeholder || "yyyy-mm-dd"}
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                disabled={field.disabled}
                required={field.required}
                error={hasError(field.name)}
              />
            </Form.Field>,
          );
          break;
        case "textArea":
          if (formData.action_target === "peer_evaluation") {
            fieldComponents.push(
              <QuestionBuilder
                field={field}
                data={formData}
                onChange={handleChange}
                value={formData[field.name]}
              />,
            );
          } else if (formData.action_target !== "break_period") {
            fieldComponents.push(
              <Form.Field key={field.name} required={field.required}>
                <label
                  className={
                    field.disabled
                      ? "database-editor-label-disabled"
                      : undefined
                  }
                >
                  {field.label}
                </label>
                <Form.TextArea
                  label={field.label}
                  as={ReactCodeMirror}
                  theme={modifiedEclipse}
                  onChange={
                    field.disabled
                      ? undefined
                      : (value) =>
                          handleChange(null, { name: field.name, value })
                  }
                  value={formData[field.name]}
                  maxHeight={"700px"}
                  extensions={[html({ autoCloseTags: true })]}
                  className={`database-editor-textarea${
                    hasError(field.name)
                      ? " database-editor-textarea-error"
                      : ""
                  }${field.disabled ? " database-editor-textarea-disabled" : ""}`}
                  required={field.required}
                  readOnly={field.disabled}
                />
              </Form.Field>,
            );
          }
          break;
        case "dropdown":
          if (field.name === "action_target") {
            fieldComponents.push(
              <Form.Field
                key={field.name}
                disabled={field.loading || field.disabled}
                required={field.required}
                error={hasError(field.name)}
              >
                <label>{field.label}</label>
                <Dropdown
                  selection
                  options={field.options}
                  loading={field.loading}
                  disabled={field.loading || field.disabled}
                  value={formData[field.name] || field.nullValue}
                  name={field.name}
                  onChange={handleChange}
                />
              </Form.Field>,
            );
            break;
          } else if (field.name === "semester_group") {
            const isRequired = formData.type === "student";
            fieldComponents.push(
              <Form.Field
                key={field.name}
                disabled={field.loading || field.disabled}
                required={isRequired}
                error={hasError(field.name)}
              >
                <label>{field.label}</label>
                <Dropdown
                  selection
                  options={field.options}
                  loading={field.loading}
                  disabled={field.loading || field.disabled}
                  value={formData[field.name] ?? field.nullValue}
                  name={field.name}
                  onChange={handleChange}
                />
              </Form.Field>,
            );
            break;
          } else {
            fieldComponents.push(
              <Form.Field
                key={field.name}
                disabled={field.loading || field.disabled}
                required={field.required}
                error={hasError(field.name)}
              >
                <label>{field.label}</label>
                <Dropdown
                  selection
                  options={field.options}
                  loading={field.loading}
                  disabled={field.loading || field.disabled}
                  value={formData[field.name] || field.nullValue}
                  name={field.name}
                  onChange={handleChange}
                />
              </Form.Field>,
            );
          }
          break;
        case "checkbox":
          if (field.disabled) {
            fieldComponents.push(
              <Form.Field key={field["name"]}>
                <label className="database-color">{field.label}</label>
                <Form.Checkbox
                  label={field["label"]}
                  checked={!!formData[field["name"]]}
                  name={field["name"]}
                  onChange={handleChange}
                  disabled={true}
                />
              </Form.Field>,
            );
            break;
          }
          fieldComponents.push(
            <Form.Field key={field["name"]}>
              <label>{field.label}</label>
              <Form.Checkbox
                label={field["label"]}
                checked={!!formData[field["name"]]}
                name={field["name"]}
                onChange={handleChange}
                disabled={false}
              />
            </Form.Field>,
          );
          break;
        case "files":
          fieldComponents.push(
            <Form.Field key={field["name"]}>
              <label>{field.label}</label>
              {formData[field["name"]].length > 0 ? (
                formData[field["name"]].map((file) => (
                  <React.Fragment key={file.link}>
                    <a target="_blank" rel="noreferrer" href={file.link}>
                      {file.title}
                    </a>
                    <br />
                  </React.Fragment>
                ))
              ) : (
                <p>No Attachments</p>
              )}
            </Form.Field>,
          );
          break;
        case "upload":
          if (field.disabled) {
            fieldComponents.push(
              <Form.Field key={field["name"]}>
                <label className="database-color">{field.label}</label>
                <input
                  type="file"
                  onChange={(event) => handleUpload(event, field.name)}
                  accept={field.accept}
                  disabled={true}
                />
              </Form.Field>,
            );
          } else {
            fieldComponents.push(
              <Form.Field
                key={field["name"]}
                required={field.required}
                error={hasError(field.name)}
              >
                <label>{field.label}</label>
                <input
                  type="file"
                  onChange={(event) => handleUpload(event, field.name)}
                  accept={field.accept}
                  disabled={false}
                />
              </Form.Field>,
            );
          }

          if (field.previewUrl) {
            fieldComponents.push(
              <Form.Field key={`${field.name}-preview`}>
                <label>{field.previewLabel || "Current File"}</label>

                {field.previewType === "video" ? (
                  <video
                    src={field.previewUrl}
                    controls
                    preload="metadata"
                    style={{
                      display: "block",
                      width: "100%",
                      maxWidth: "360px",
                      borderRadius: "4px",
                    }}
                  />
                ) : (
                  <a href={field.previewUrl} target="_blank" rel="noreferrer">
                    <img
                      src={field.previewUrl}
                      alt={field.previewLabel || "File preview"}
                      style={{
                        display: "block",
                        maxWidth: "260px",
                        maxHeight: "180px",
                        width: "auto",
                        height: "auto",
                        objectFit: "contain",
                        borderRadius: "4px",
                      }}
                    />
                  </a>
                )}

                <a
                  href={field.previewUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{ display: "block", marginTop: "8px" }}
                >
                  Open current file
                </a>
              </Form.Field>,
            );
          }

          break;
        case "multiSelectDropdown":
          fieldComponents.push(
            <Form.Field
              key={field.name}
              disabled={field.loading || field.disabled}
            >
              <label>{field.label}</label>
              <Dropdown
                multiple
                search
                selection
                placeholder={field.name}
                options={field.options}
                loading={field.loading}
                disabled={field.loading || field.disabled}
                value={formData[field.name]}
                name={field.name}
                onChange={handleChange}
              />
            </Form.Field>,
          );
          break;
        case "searchDropdown":
          fieldComponents.push(
            <Form.Field
              key={field.name}
              disabled={field.loading || field.disabled}
            >
              <label>{field.label}</label>
              <Dropdown
                search
                selection
                placeholder={field.name}
                options={field.options}
                loading={field.loading}
                disabled={field.loading || field.disabled}
                value={formData[field.name]}
                name={field.name}
                onChange={handleChange}
              />
            </Form.Field>,
          );
          break;
        case "note":
          if (field.content) {
            fieldComponents.push(
              <Form.Field key={field.name}>{field.content}</Form.Field>,
            );
          }
          break;
        case "activeCheckbox":
          fieldComponents.push(
            <Form.Field key={field["name"]}>
              {formData[field["name"]] !== "" && (
                <Label>
                  Deactivated at: {formData[field["name"]] || "now"}
                </Label>
              )}
              <Form.Checkbox
                label={field["label"]}
                checked={formData[field["name"]] === ""}
                name={field["name"]}
                onChange={(e, { name, value, checked }) =>
                  handleChange(e, { name, value, checked, isActiveField: true })
                }
                disabled={field.disabled}
              />
            </Form.Field>,
          );
          break;
        default:
          console.warn(`Found unknown field type: "${field.type}"`);
          break;
      }
    }
  }

  const isProjectLocked = formFieldArray.some(
    (field) => field.name === "synopsis" && field.disabled,
  );

  const modalActions = () => {
    let mock = false;
    if (props.initialState.hasOwnProperty("mockUser")) {
      if (Object.entries(props.initialState.mockUser).length !== 0) mock = true;
    }
    if (props.viewOnly) return [{ key: "Close", content: "Close" }];
    if (isProjectLocked)
      return [
        {
          key: "cancel",
          content: "Cancel",
          onClick: (event) => handleCancel(event),
          color: "grey",
        },
      ];

    return [
      {
        key: "cancel",
        content: "Cancel",
        onClick: (event) => handleCancel(event),
        color: "grey",
      },
      ...(props.preview?.enabled && !!formData.action_target
        ? [
            {
              key: "preview",
              content: "Preview",
              icon: "eye",
              labelPosition: "right",
              onClick: openPreview,
            },
          ]
        : []),
      {
        key: "submit",
        content: mock
          ? `Submitting ${props.initialState.mockUser.fname} ${props.initialState.mockUser.lname} as ${props.initialState.user.fname} ${props.initialState.user.lname}`
          : "Submit",
        onClick: (event) => handleSubmit(event),
        labelPosition: "right",
        icon: "check",
        positive: true,
      },
    ];
  };

  let trigger = (
    <Button
      content={props.content}
      icon={props.button}
      loading={preparing}
      disabled={preparing}
    />
  );
  if (props.trigger) trigger = props.trigger;

  const suppressParentCloseRef = useRef(false);

  const openPreview = (e) => {
    e?.stopPropagation?.();
    e?.preventDefault?.();
    suppressParentCloseRef.current = true;
    setShowPreview(true);
  };

  const closePreview = (e) => {
    e?.stopPropagation?.();
    setShowPreview(false);
    setTimeout(() => {
      suppressParentCloseRef.current = false;
    }, 300);
  };

  const resetFormAndClose = () => {
    setErrors([]);
    setErrorSubmitted(false);
    setFormData(initialState);
    formRef.current = null;
    setFormTouched(false);
    setReadyToMark(false);
    setOpen(false);
    props.isOpenCallback?.(false);
  };

  const requestClose = () => {
    // Prevent a stacked preview or status modal from dismissing the editor.
    if (suppressParentCloseRef.current || isUploading) return;
    if (justSaved) {
      setJustSaved(false);
      resetFormAndClose();
      return;
    }
    if (formTouched && !props.viewOnly) {
      // Do not close the editor until the user confirms discarding changes.
      setPendingCloseAction(() => resetFormAndClose);
      setUnsavedModalOpen(true);
      return;
    }
    resetFormAndClose();
  };

  const unsavedChangesModal = (
    <Modal
      open={unsavedModalOpen}
      size="tiny"
      className="unsaved-modal"
      onClose={() => setUnsavedModalOpen(false)}
      closeOnDimmerClick={false}
      closeIcon={false}
    >
      <Modal.Header>Unsaved Changes</Modal.Header>
      <Modal.Content>
        You have unsaved changes. Are you sure you want to close without saving?
      </Modal.Content>
      <Modal.Actions>
        <Button onClick={() => setUnsavedModalOpen(false)}>Keep Working</Button>
        <Button
          negative
          onClick={() => {
            setUnsavedModalOpen(false);
            pendingCloseAction?.();
          }}
        >
          Discard Changes
        </Button>
      </Modal.Actions>
    </Modal>
  );

  return (
    <>
      <Modal
        closeOnDimmerClick={false}
        closeOnEscape={false}
        className="sticky"
        closeIcon
        trigger={trigger}
        open={open}
        onClose={requestClose}
        onOpen={async () => {
          if (preparing) return;
          if (props.beforeOpen) {
            setPreparing(true);
            try {
              const fields = await props.beforeOpen();
              setFormData(fields);
            } catch (error) {
              console.error("Unable to load editor data", error);
              alert("Unable to load project information. Please try again.");
              return;
            } finally {
              setPreparing(false);
            }
          }
          ignoreNextChangeRef.current = false;
          setUploadProgress(0);
          setIsUploading(false);
          setOpen(true);
          props.isOpenCallback?.(true);
          setFormTouched(false);
          setReadyToMark(false);
          setTimeout(() => setReadyToMark(true), 250);
          setJustSaved(false);
        }}
      >
        <Modal.Header>{props.header}</Modal.Header>
        <Modal.Content>
          {errors?.length > 0 && (
            <div className="submission-errors">
              <Message error>
                <MessageHeader>
                  <Icon name="warning circle" /> Errors:
                </MessageHeader>
                <MessageList>
                  {errors.map((err) => (
                    <li key={err.name}>{err.message}</li>
                  ))}
                </MessageList>
              </Message>
              <br />
            </div>
          )}

          <Form onChange={markFormAsTouched}>{fieldComponents}</Form>
          {isUploading && (
            <Progress
              className="upload-progress"
              percent={uploadProgress}
              progress
              indicating={uploadProgress < 100}
              success={uploadProgress === 100}
            >
              {uploadProgress < 100
                ? `Uploading... ${uploadProgress}%`
                : "Upload complete. Processing submission..."}
            </Progress>
          )}
          {props.childComponents}
          {props.body}
        </Modal.Content>
        <Modal.Actions>
          {modalActions().map(({ key, onClick, ...buttonProps }) => (
            <Button
              key={key}
              {...buttonProps}
              disabled={isUploading || buttonProps.disabled}
              onClick={(event) => {
                event.stopPropagation();
                if (onClick) onClick(event);
                else requestClose();
              }}
            />
          ))}
        </Modal.Actions>
      </Modal>

      <Modal
        className="stacked"
        closeOnDimmerClick={false}
        size="tiny"
        open={!!submissionModalOpen}
        {...generateModalFields()}
        onClose={() => {
          suppressParentCloseRef.current = true;
          closeSubmissionModal();
          setTimeout(() => {
            suppressParentCloseRef.current = false;
          }, 100);
        }}
        dimmer={false}
        mountNode={document.body}
      />

      {props.preview?.enabled && (
        <Modal
          className="stacked"
          open={showPreview}
          size="large"
          onClose={closePreview}
          closeOnEscape
          closeOnDimmerClick={false}
          dimmer={false}
          mountNode={document.body}
          header={props.preview.title ?? "Preview"}
          style={{
            position: "fixed",
            top: "50%",
            left: "20%",
            transform: "translate(-50%,-50%)",
            margin: 0,
            zIndex: 2000,
          }}
          content={{
            content: (
              <div
                style={{
                  padding: "1rem",
                  maxHeight: "70vh",
                  overflowY: "auto",
                }}
              >
                {props.preview.render?.(formData)}
              </div>
            ),
          }}
          actions={[
            {
              key: "close",
              content: "Close",
              onClick: (e) => {
                e.stopPropagation();
                closePreview(e);
              },
            },
          ]}
        />
      )}
      {unsavedChangesModal}
    </>
  );
}
