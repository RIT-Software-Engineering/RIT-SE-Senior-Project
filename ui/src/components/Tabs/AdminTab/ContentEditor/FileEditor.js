import React, { useEffect, useRef, useState } from "react";
import { Accordion, Form, Button, Modal } from "semantic-ui-react";
import { config } from "../../../util/functions/constants";
import { SecureFetch } from "../../../util/functions/secureFetch";
import dayjs from "dayjs";
import FileManager from "./FileManager";
import OverviewEditor from "./OverviewEditor";

/**
 * Content Editor Accordion in Admin Tab
 */
export default function FileEditor() {
  const fileInput = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const [files, setFiles] = useState(null);
  const [revision, setRevision] = useState(0);
  const [path, setPath] = useState("/");
  const [response, setResponse] = useState(null);
  const [addFileOpen, setAddFileOpen] = useState(false); // used for upload file modal

  const visible = expanded || addFileOpen;
  useEffect(() => {
    if (!visible) return;
    const controller = new AbortController();
    const { signal } = controller;
    const loadFiles = async () => {
      const result = [];
      const queue = [""];
      const readDirectory = async (directory) => {
        const response = await SecureFetch(
          `${config.url.API_GET_FILES}?path=${encodeURIComponent(directory)}`,
          { signal },
        );
        const entries = await response.json();
        if (!entries.length && directory) {
          result.push({ key: directory, modified: 0, size: 0 });
        }
        for (const entry of entries) {
          const key = directory + entry.file;
          if (entry.isDirectory ?? !entry.file.includes(".")) {
            queue.push(key + "/");
          } else {
            result.push({
              key,
              modified: dayjs(entry.lastModified).toDate(),
              size: entry.size,
            });
          }
        }
      };
      while (queue.length && !signal.aborted) {
        await Promise.all(queue.splice(0, 4).map(readDirectory));
      }
      if (!signal.aborted) setFiles(result);
    };
    setFiles(null);
    loadFiles().catch((error) => {
      if (!signal.aborted) {
        alert("Failed to load files " + error);
        setFiles([]);
      }
    });
    return () => controller.abort();
  }, [visible, revision]);

  const directories = React.useMemo(() => {
    const paths = new Set();
    for (const { key } of files || []) {
      for (let i = key.indexOf("/"); i !== -1; i = key.indexOf("/", i + 1)) {
        paths.add(key.slice(0, i));
      }
    }
    return [...paths].sort();
  }, [files]);

  /**
   * Toggle modal that lets you upload files
   */
  const toggleFileUploadModalOpen = () => {
    setPath("/");
    setResponse(null);
    setAddFileOpen(!addFileOpen);
  };

  /**
   * Handles logic for sending request to upload files
   */
  const uploadFiles = (event) => {
    event.preventDefault();

    if (!files) return;
    if (fileInput.current.files.length === 0) {
      alert("No files to upload");
      return;
    }

    const body = new FormData();

    body.append("path", path);

    for (let i = 0; i < fileInput.current.files.length; i++) {
      body.append("files", fileInput.current.files[i]);
    }

    SecureFetch(config.url.API_POST_UPLOAD_FILES, {
      method: "post",
      body: body,
    })
      .then((response) => response.json())
      .then((response) => {
        setResponse(response);
        if (!response.error) setRevision((value) => value + 1);
      })
      .catch((err) => {
        setResponse({ msg: "Failure:", error: err });
      });
  };

  /**
   * Content inside the upload files modal with dropdown to select path, browse files, and upload files button
   */
  const uploadFilesDisplay = () => {
    return (
      <div>
        <Form.Field>
          <label>Select directory path to upload</label>
          <select
            value={path}
            onChange={(e) => {
              setPath(e.target.value);
              setResponse(null);
            }}
          >
            <option value="/">/</option>
            {directories.map((uploadPath, idx) => (
              <option value={uploadPath} key={idx}>
                {uploadPath}
              </option>
            ))}
          </select>
        </Form.Field>
        <Form.Field>
          <label>Select files to upload</label>
          <input
            type="file"
            multiple
            ref={fileInput}
            onChange={() => {
              setResponse(null);
            }}
          />
        </Form.Field>
        <Form.Field>
          {response && (
            <>
              <label>{response.msg}</label>
              {response.filesUploaded &&
                response.filesUploaded.map((file, idx) => {
                  return (
                    <div key={idx}>
                      <a href={file} target="_blank" rel="noreferrer">
                        {file}
                      </a>
                      <br />
                    </div>
                  );
                })}
              {response.error && JSON.stringify(response.error)}
            </>
          )}
        </Form.Field>
        <Button disabled={!files} type="submit">
          Upload Files
        </Button>
      </div>
    );
  };

  return (
    <div className="accordion-button-group">
      <Accordion
        fluid
        styled
        onTitleClick={() => setExpanded((value) => !value)}
        panels={[
          {
            active: expanded,
            key: "fileEditor",
            title: "Content",
            content: {
              content: (
                <>
                  {/* Modal with add file functionality */}
                  <Modal
                    closeOnDimmerClick={false}
                    closeOnEscape={false}
                    className={"sticky"}
                    closeIcon={true}
                    open={addFileOpen}
                    onClose={() => setAddFileOpen(false)}
                    onOpen={() => setAddFileOpen(true)}
                  >
                    <Modal.Header>Upload Files</Modal.Header>
                    <Modal.Content>
                      <Form onSubmit={uploadFiles}>
                        <div>{uploadFilesDisplay()}</div>
                      </Form>
                    </Modal.Content>
                    <Modal.Actions>
                      <Button onClick={() => setAddFileOpen(false)}>
                        Close
                      </Button>
                    </Modal.Actions>
                  </Modal>
                  {expanded &&
                    (files ? (
                      <FileManager myFiles={files} setMyFiles={setFiles} />
                    ) : (
                      <p>Loading files…</p>
                    ))}
                  {expanded && <OverviewEditor />}
                </>
              ),
            },
          },
        ]}
      />
      <div className="accordion-buttons-container">
        <button
          className="circular ui icon button"
          onClick={toggleFileUploadModalOpen}
        >
          <i className="plus icon"></i>
        </button>
      </div>
    </div>
  );
}
