import { peerLabel } from "../functions/peerIdentity";
import React, { useContext, useEffect, useState } from "react";
import { USERTYPES } from "../functions/constants";
import {
  Divider,
  Icon,
  Message,
  Rating,
  Table,
  Label,
  Popup,
  Accordion,
} from "semantic-ui-react";
import { UserContext } from "../functions/UserContext";
import ProfileCircle from "./ProfileCircle";
import "./../../../css/utils/evaluation.css";

export default function EvalReview(props) {
  const [userFeedback, setUserFeedback] = useState([]);
  const [studentExpanded, setStudentExpanded] = useState({});
  const coachFeedback = props.forms;
  const userContext = useContext(UserContext);
  const userId = userContext.user.user;
  const userIsStudent = userContext.user.role === USERTYPES.STUDENT;
  const [canUseAI, setCanUseAI] = useState(false);

  useEffect(() => {
    let sortedFeedback = [];
    if (!coachFeedback || !coachFeedback.Students) {
      return;
    }
    sortedFeedback.push(
      Object.fromEntries(
        Object.entries(coachFeedback.Students).filter(
          ([student, _]) =>
            !userIsStudent ||
            (coachFeedback.StudentKey === "system_id" && userId === student),
        ),
      ),
    );

    setUserFeedback(sortedFeedback);
  }, [setUserFeedback, coachFeedback, userIsStudent, userId]);

  useEffect(() => {
    if (userIsStudent) {
      setStudentExpanded((prev) => ({ ...prev, [userId]: true }));
    }
  }, [userIsStudent, userId]);

  const generateFeedbackCards = (student, index) => {
    return (
      <div key={"EvalReview" + props.id}>
        {Object.entries(student).map(([student_name, data]) => {
          const label = peerLabel(coachFeedback.StudentNames, student_name);
          const hasSelfRating =
            data.SelfRating && Object.keys(data.SelfRating).length > 0;
          return (
            <Accordion
              fluid
              styled
              key={props.id + student_name + "Card" + index}
            >
              <Accordion.Title
                active={studentExpanded[student_name]}
                index={index}
                onClick={() => {
                  setStudentExpanded((prev) => ({
                    ...prev,
                    [student_name]: !studentExpanded[student_name],
                  }));
                }}
                className="evaluation-accordian"
              >
                <Icon name="dropdown" />
                <ProfileCircle name={label} size="tiny" />
                {userIsStudent ? "Your" : `${label}'s`} Feedback Summary
              </Accordion.Title>
              {(studentExpanded[student_name] || userIsStudent) && (
                <Accordion.Content active={studentExpanded[student_name]}>
                  <Table striped>
                    <Table.Header>
                      <Table.Row>
                        <Table.HeaderCell>Category</Table.HeaderCell>
                        <Table.HeaderCell>Rating</Table.HeaderCell>
                        {hasSelfRating && (
                          <Table.HeaderCell>Self Rating</Table.HeaderCell>
                        )}
                      </Table.Row>
                    </Table.Header>
                    <Table.Body>
                      {Object.entries(data.AverageRatings).map(
                        ([category, rating]) => (
                          <Table.Row
                            key={props.id + student_name + category + "Rating"}
                          >
                            <Table.Cell>{category}</Table.Cell>
                            <Table.Cell>
                              <Rating
                                defaultRating={rating}
                                disabled
                                maxRating={5}
                              />{" "}
                              ({Math.round(rating * 100) / 100})
                            </Table.Cell>
                            {hasSelfRating && (
                              <Table.Cell>
                                {data.SelfRating[category] && (
                                  <>
                                    <Rating
                                      defaultRating={data.SelfRating[category]}
                                      disabled
                                      maxRating={5}
                                    />
                                    <span>
                                      (
                                      {Math.round(
                                        data.SelfRating[category] * 100,
                                      ) / 100}
                                      )
                                    </span>
                                  </>
                                )}
                              </Table.Cell>
                            )}
                          </Table.Row>
                        ),
                      )}
                    </Table.Body>
                  </Table>
                  <Message color={"grey"}>
                    <Message.Header>
                      {"Coach Feedback"}{" "}
                      <p>(AI Is available for coach to use)</p>{" "}
                    </Message.Header>
                    {data.UsedAI && (
                      <Popup
                        content={
                          <Label basic color={"blue"} as={"a"} image>
                            <img
                              src={"Gemini_language_model_logo.png"}
                              alt="Google Gemini  logo"
                              color="white"
                              className="evaluation-label"
                            />
                            <p className="evaluation-popup">
                              {" "}
                              was used to aid the coach in your feedback.
                            </p>
                          </Label>
                        }
                        flowing
                        trigger={
                          <Label
                            corner={"right"}
                            icon={"google"}
                            color={"blue"}
                          />
                        }
                      />
                    )}
                    <Divider />
                    <Message.Content content={data.Feedback} />
                  </Message>
                </Accordion.Content>
              )}
            </Accordion>
          );
        })}
      </div>
    );
  };

  return (
    <div>
      {props.isSub ? (
        userFeedback.map((feedback, index) =>
          generateFeedbackCards(feedback, index),
        )
      ) : (
        <h5>No Submission</h5>
      )}
    </div>
  );
}
