import { peerEntry, peerField, peerLabel } from "../functions/peerIdentity";
import React, { useEffect, useState } from "react";
import {
  Button,
  Confirm,
  Dimmer,
  Divider,
  Form,
  FormField,
  Grid,
  Header,
  Icon,
  Label,
  List,
  ListItem,
  Loader,
  Popup,
  Radio,
  TextArea,
} from "semantic-ui-react";
import { SecureFetch } from "../functions/secureFetch";
import { config } from "../functions/constants";
import ResultTable from "./ResultTable";
import { PROMPT_GENERATE_FEEDBACK_SUMMARY } from "../functions/constants";
import ProfileCircle from "./ProfileCircle";
import "./../../../css/utils/coach.css";

export default function CoachFeedback(props) {
  const studentList = Object.keys(props.roster);
  const [studentData, setStudentData] = useState([]);
  const missingStudents = studentList.filter(
    (id) => !studentData.some((log) => log.authorId === id),
  );
  const allSubmissionsMade = missingStudents.length === 0;
  const [confirmedStates, setConfirmedStates] = useState(false);
  const [loadingStates, setLoadingStates] = useState(false);
  const [coachSummaryText, setCoachSummaryText] = useState({});
  const [aiSummaryText, setAISummaryText] = useState({});
  const [usedAI, setUsedAI] = useState([]);
  const [expandedFeedback, setExpandedFeedback] = useState({});
  const [customPrompt, setCustomPrompt] = useState(
    PROMPT_GENERATE_FEEDBACK_SUMMARY,
  );
  const [isEditingPrompt, setIsEditingPrompt] = useState(false);
  const [tempPrompt, setTempPrompt] = useState(customPrompt);
  const [canUseAI, setCanUseAI] = useState(false);

  const expandFeedback = (category) => {
    setExpandedFeedback({
      ...expandedFeedback,
      [category]: !expandedFeedback[category],
    });
  };

  useEffect(() => {
    let current = true;
    setStudentData([]);
    SecureFetch(
      `${config.url.API_GET_ACTION_LOGS}?project_id=${props.team}&action_id=${props.action_id}`,
    )
      .then((response) => response.json())
      .then((actionLogs) => {
        const latest = new Map();
        for (const log of actionLogs) {
          const form = JSON.parse(log.form_data);
          if (!form || form.Submitter === "COACH") continue;
          const previous = latest.get(log.system_id);
          if (!previous || previous.logId < log.action_log_id) {
            latest.set(log.system_id, {
              ...form,
              authorId: log.system_id,
              logId: log.action_log_id,
            });
          }
        }
        if (current) setStudentData([...latest.values()]);
      })
      .catch((err) => console.error("Failed to get submissions", err));
    return () => {
      current = false;
    };
  }, [props.team, props.action_id]);

  const OpenPopup = (s) => {
    setConfirmedStates((prev) => ({
      ...prev,
      [s]: true,
    }));
  };

  const ClosePopup = (s) => {
    setConfirmedStates((prev) => ({
      ...prev,
      [s]: false,
    }));
  };

  useEffect(() => {
    SecureFetch(`${config.url.API_CHECK_GEMINI_KEY_EXISTS}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.valid === true) {
          setCanUseAI(true);
        } else {
          setCanUseAI(false);
        }
      })
      .catch((err) => {
        setCanUseAI(false);
      });
  }, []);

  const getSummarization = (id, context, prompt) => {
    const body = new FormData();
    body.append("context", JSON.stringify(context));
    body.append("prompt", prompt);

    updateLoadingState(id, true);

    SecureFetch(`${config.url.API_GENERATE_RESPONSE}`, {
      method: "post",
      body: body,
    })
      .then((response) => response.text())
      .then((data) => {
        updateAISummaryText(id, data);
      })
      .catch((error) => {
        console.error("Error Generating AI Response:", error);
      })
      .finally(() => {
        updateLoadingState(id, false);
      });
  };

  const updateLoadingState = (id, value) => {
    setLoadingStates((prevState) => ({
      ...prevState,
      [id]: value,
    }));
  };

  const updateCoachSummaryText = (id, newText) => {
    if (newText === "") {
      setUsedAI((prevState) => ({
        ...prevState,
        [id]: false,
      }));
    }
    setCoachSummaryText((prevState) => ({
      ...prevState,
      [id]: newText,
    }));
  };

  const updateAISummaryText = (id, newText) => {
    if (newText === "") {
      setUsedAI((prevState) => ({
        ...prevState,
        [id]: false,
      }));
    }

    setAISummaryText((prevState) => ({
      ...prevState,
      [id]: newText,
    }));
  };

  const handleGenerateSummarization = (s, context) => {
    ClosePopup(s);
    getSummarization(s, context, customPrompt);
    setUsedAI((prev) => ({
      ...prev,
      [s]: true,
    }));
  };

  const copyToClipboard = async (student) => {
    try {
      const textToCopy = aiSummaryText[student] || "";
      await navigator.clipboard.writeText(textToCopy);
    } catch (err) {
      console.error("Failed to copy text: ", err);
      // Fallback for older browsers
      const TextArea = document.createElement("TextArea");
      TextArea.value = aiSummaryText[student] || "";
      document.body.appendChild(TextArea);
      TextArea.select();
      TextArea.setSelectionRange(0, 99999);
      document.execCommand("copy");
      document.body.removeChild(TextArea);
    }
  };

  const generateFeedbackForm = (student, index) => {
    const maxRating = 5;
    const label = peerLabel(props.roster, student);
    const studentSubmission = studentData.find(
      (form) => form.authorId === student,
    );
    if (!studentSubmission) return null;

    const otherStudentRatings = studentData
      .filter((form) => form.authorId !== student && peerEntry(form, student))
      .map((form) => ({
        From: props.roster[form.authorId] || form.Submitter,
        Ratings: form.Students[student].Ratings ?? {},
        Feedback: form.Students[student].Feedback ?? {},
      }));

    const CoachFeedback = studentSubmission.CoachFeedback ?? {};
    const SelfFeedback = peerEntry(studentSubmission, student) ?? {};
    const OthersFeedback =
      otherStudentRatings.length > 0 ? otherStudentRatings : [];

    // NOTE: Average Ratings Calculation
    const OthersFeedbackAvg = {};

    OthersFeedback.forEach(({ Ratings: otherRatings }) => {
      Object.entries(otherRatings).forEach(([category, newRating]) => {
        if (!OthersFeedbackAvg[category]) OthersFeedbackAvg[category] = [];
        OthersFeedbackAvg[category].push(newRating);
      });
    });

    Object.entries(OthersFeedbackAvg).forEach(([category, ratings]) => {
      OthersFeedbackAvg[category] = ratings.reduce(
        (prev, curr, _, { length }) => prev + curr / length,
        0,
      );
    });

    // NOTE: Qualitative Feedback
    const QualitativeFeedback = {};
    const appendQualitativeFeedback = (feedbackObject, from) => {
      Object.entries(feedbackObject).forEach(([category, feedback]) => {
        if (!OthersFeedbackAvg[category]) {
          if (!QualitativeFeedback[category])
            QualitativeFeedback[category] = [];
          QualitativeFeedback[category].push({
            From: from,
            Feedback: feedback,
          });
        }
      });
    };

    OthersFeedback.forEach(({ From, Feedback }) =>
      appendQualitativeFeedback(Feedback, From),
    );
    if (SelfFeedback.Feedback) {
      appendQualitativeFeedback(SelfFeedback.Feedback, label);
    }

    const AIContext = {
      Student: props.roster[student],
      Ratings: OthersFeedback.map((feedback) => {
        return {
          From: feedback.From,
          Feedback: feedback.Feedback,
        };
      }),
    };

    const hasAverageFeedback = Object.keys(OthersFeedbackAvg).length > 0;
    const hasCoachFeedback = Object.keys(CoachFeedback).length > 0;
    const hasQualitativeFeedback = Object.keys(QualitativeFeedback).length > 0;

    return (
      <div key={index}>
        <Divider section />
        <Header size={"huge"} block inverted className="coach-header">
          <ProfileCircle name={label} showFullName />
        </Header>

        {/*NOTE: Coach Feedback View*/}
        <div>
          <Header as="h3">
            Feedback for Coach{" "}
            <Popup
              content="NOT Visible to  Evaluated Student "
              trigger={<Icon name={"eye slash"}></Icon>}
            />
          </Header>
          {hasCoachFeedback ? (
            <Grid>
              {Object.keys(CoachFeedback).map((category, index) => {
                if (index % 2 === 0) {
                  return (
                    <Grid.Row columns={2} key={index}>
                      <Grid.Column>
                        <Label className="coach-label" as="h2">
                          {Object.keys(CoachFeedback)[index]}
                        </Label>
                        <TextArea
                          rows={4}
                          value={
                            CoachFeedback[Object.keys(CoachFeedback)[index]] ||
                            "No Feedback Given"
                          }
                          readOnly={true}
                        />
                      </Grid.Column>
                      {Object.keys(CoachFeedback)[index + 1] && (
                        <Grid.Column>
                          <Label className="coach-label" as="h2">
                            {Object.keys(CoachFeedback)[index + 1]}
                          </Label>
                          <TextArea
                            rows={4}
                            value={
                              CoachFeedback[
                                Object.keys(CoachFeedback)[index + 1]
                              ] || "No Feedback Given"
                            }
                            readOnly={true}
                          />
                        </Grid.Column>
                      )}
                    </Grid.Row>
                  );
                }
                return null;
              })}
            </Grid>
          ) : (
            <p>No Feedback Available</p>
          )}
          <Divider section />
        </div>

        {/*NOTE: Student Qualitative Feedback View*/}
        <div>
          <Header as="h3">
            Feedback for {label}
            <Popup
              content="NOT Visible to  Evaluated Student "
              trigger={<Icon name={"eye slash"} className="coach-icon"></Icon>}
            />
          </Header>

          {hasQualitativeFeedback ? (
            Object.entries(QualitativeFeedback).map(
              ([category, feedbacks], index) => {
                return (
                  <div key={index}>
                    <Label
                      as="h2"
                      className="coach-feedback"
                      onClick={() => {
                        expandFeedback(category);
                      }}
                    >
                      <Icon
                        name={
                          !expandedFeedback[category]
                            ? "chevron down"
                            : "chevron up"
                        }
                      />
                      {category}
                    </Label>
                    {!expandedFeedback[category] &&
                      feedbacks.map(({ From, Feedback }, index) => {
                        return (
                          <div key={index} className="coach-expand-feedback">
                            <Label
                              ribbon
                              color={From === label ? "black" : "grey"}
                              as="h3"
                            >
                              {From}
                            </Label>
                            <TextArea
                              rows={4}
                              value={Feedback}
                              readOnly={true}
                            />
                          </div>
                        );
                      })}
                  </div>
                );
              },
            )
          ) : (
            <p>No Feedback Available</p>
          )}
          <Divider section />
        </div>

        {/*NOTE: AVERAGE RATINGS VIEW*/}
        <div>
          <Header as="h3">
            Average Ratings from Team Members
            <Popup
              icon={"eye"}
              content="Visible to Evaluated Student"
              trigger={<Icon name={"eye"} className="coach-icon" />}
            />
          </Header>
          {hasAverageFeedback ? (
            <div>
              <div>
                <ResultTable
                  OthersFeedback={OthersFeedback}
                  OthersFeedbackAvg={OthersFeedbackAvg}
                  SelfFeedback={SelfFeedback}
                  maxRating={maxRating}
                  student={label}
                  studentId={student}
                />
              </div>
            </div>
          ) : (
            <>
              <p>No Ratings Available</p>
            </>
          )}
        </div>
        <Divider section />

        <FormField>
          <Header as={"h3"}>
            Coach Summarization + Feedback
            <Popup
              trigger={<Icon name={"eye"} className="coach-icon" />}
              content={"Visible to  Evaluated Student"}
            />
          </Header>
          <TextArea
            placeholder={`Enter your feedback to ${label} here based from the other students'`}
            name={peerField("CoachFeedback", "Final", student)}
            key={"coach-feedback" + index}
            rows={5}
            required
            value={coachSummaryText[student]}
            onChange={(e) => updateCoachSummaryText(student, e.target.value)}
          />
          <br /> <br />
          {canUseAI && (
            <Dimmer.Dimmable dimmed={loadingStates[student]}>
              <Dimmer active={loadingStates[student]} inverted>
                <Loader
                  active={loadingStates[student]}
                  content="Generating Summarization from AI"
                />
              </Dimmer>
              {aiSummaryText[student] && (
                <TextArea
                  placeholder={`Generate AI Summary of all peer feedback given to ${label} here to aid in your feedback.`}
                  key={"coach-feedback-ai" + index}
                  rows={5}
                  value={aiSummaryText[student] ?? ""}
                  onChange={(_) =>
                    updateAISummaryText(student, aiSummaryText[student])
                  }
                  className="coach-AI-summary"
                />
              )}
              <div className="coach-button-editing">
                <Button
                  color="grey"
                  onClick={() => {
                    setIsEditingPrompt(!isEditingPrompt);
                    setTempPrompt(customPrompt);
                  }}
                >
                  {isEditingPrompt ? "Close Prompt Editor" : "Edit Prompt"}
                </Button>
                <div className="coach-button-AI">
                  {aiSummaryText[student] && (
                    <Button
                      color="blue"
                      icon="copy"
                      content="Copy AI Summary"
                      onClick={() => copyToClipboard(student)}
                    />
                  )}
                  <Button
                    onClick={(_) => OpenPopup(student)}
                    color="grey"
                    content={
                      customPrompt !== PROMPT_GENERATE_FEEDBACK_SUMMARY
                        ? "Generate AI Summarization with Custom Prompt"
                        : "Generate AI Summarization"
                    }
                  />
                </div>
              </div>
              <Confirm
                className="coach-confirm"
                content={
                  "Are you sure? \n(This will override the current textbox, and will let the student know Ai was used for Summarization) "
                }
                open={confirmedStates[student]}
                onCancel={() => ClosePopup(student)}
                onConfirm={() =>
                  handleGenerateSummarization(student, AIContext)
                }
                cancelButton={{ content: "Cancel", color: "grey" }}
              />

              <Radio
                name={peerField("UsedAI", "", student)}
                className="coach-radio"
                checked={usedAI[student]}
                value={usedAI[student] ? 1 : 0}
              />
              <div>
                {isEditingPrompt && (
                  <div>
                    <TextArea
                      value={tempPrompt}
                      onChange={(e) => setTempPrompt(e.target.value)}
                      rows={8}
                      className={
                        tempPrompt !== PROMPT_GENERATE_FEEDBACK_SUMMARY
                          ? "coach-prompt-textarea coach-prompt-textarea-modified"
                          : "coach-prompt-textarea"
                      }
                    />
                    <div>
                      <Button
                        color="blue"
                        onClick={() => {
                          setCustomPrompt(tempPrompt);
                          setIsEditingPrompt(false);
                        }}
                      >
                        Save
                      </Button>
                      <Button
                        color="red"
                        onClick={() => {
                          setCustomPrompt(PROMPT_GENERATE_FEEDBACK_SUMMARY);
                          setIsEditingPrompt(false);
                        }}
                      >
                        Reset
                      </Button>
                      <Button
                        color="grey"
                        onClick={() => {
                          setIsEditingPrompt(false);
                        }}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </Dimmer.Dimmable>
          )}
        </FormField>
      </div>
    );
  };

  if (studentList.length === 0 || studentData.length === 0) {
    return <Header as="h1">None Available</Header>;
  }

  if (studentData.some((form) => form.StudentKey !== "system_id")) {
    return (
      <Header>
        Legacy submissions need ID migration before coach feedback can be
        submitted.
      </Header>
    );
  }

  return (
    <>
      <Header as="h1">Peer Evaluation Summary</Header>
      {allSubmissionsMade ? (
        <></>
      ) : (
        <>
          <Header as="h3" color="red">
            Not all students have submitted their feedback.
          </Header>
          <Header as="h4">
            The following students are yet to submit their feedback:
          </Header>
          <List>
            {missingStudents.map((student, index) => (
              <ListItem key={index}>
                {peerLabel(props.roster, student)}
              </ListItem>
            ))}
          </List>
        </>
      )}

      <Form>
        {studentList.map((student, index) =>
          generateFeedbackForm(student, index),
        )}
      </Form>
    </>
  );
}
