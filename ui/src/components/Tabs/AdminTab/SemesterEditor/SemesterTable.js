import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableHeaderCell,
  TableRow,
} from "semantic-ui-react";
import { formatDateNoOffset } from "../../../util/functions/utils";
import SemesterPanel from "./SemesterPanel";
import "../../../../css/utils/responsive.css";

export default function SemesterTable(props) {
  const renderSemester = () => {
    return [...props.semesters]
      .sort((a, b) => new Date(b.end_date) - new Date(a.end_date))
      .map((semester, i) => {
        return (
          <TableRow key={i}>
            <TableCell>{`${semester.name} (ID: ${semester.semester_id})`}</TableCell>
            <TableCell>
              <span className="mobile-only-label">Department: </span>
              {semester.dept}
            </TableCell>
            <TableCell>
              <span className="mobile-only-label">Start Date: </span>
              {formatDateNoOffset(semester.start_date)}
            </TableCell>
            <TableCell>
              <span className="mobile-only-label">End Date: </span>
              {formatDateNoOffset(semester.end_date)}
            </TableCell>

            <TableCell>
              <SemesterPanel
                semester={semester}
                semesterData={props.semesterData}
                header={`Currently Editing "${semester.name} (${semester.semester_id})"`}
                key={"editSemester-" + i}
                callback={props.callback}
              />
            </TableCell>
          </TableRow>
        );
      });
  };

  return (
    <>
      <Table stackable className="stackable-hide-header">
        <TableHeader>
          <TableRow>
            <TableHeaderCell
            // sorted={proposalData.column === COLUMNS.DATE ? proposalData.direction : null}
            // onClick={() => changeSort(COLUMNS.DATE)}
            >
              Semester Name (Semester ID)
            </TableHeaderCell>
            <TableHeaderCell
            // sorted={proposalData.column === COLUMNS.ACTION ? proposalData.direction : null}
            // onClick={() => changeSort(COLUMNS.ACTION)}
            >
              Department
            </TableHeaderCell>
            <TableHeaderCell
            // sorted={proposalData.column === COLUMNS.TITLE ? proposalData.direction : null}
            // onClick={() => changeSort(COLUMNS.TITLE)}
            >
              Start Date
            </TableHeaderCell>
            <TableHeaderCell
            // sorted={proposalData.column === COLUMNS.ATTACHMENTS ? proposalData.direction : null}
            // onClick={() => changeSort(COLUMNS.ATTACHMENTS)}
            >
              End Date
            </TableHeaderCell>
            <TableHeaderCell
            // sorted={proposalData.column === COLUMNS.ATTACHMENTS ? proposalData.direction : null}
            // onClick={() => changeSort(COLUMNS.ATTACHMENTS)}
            >
              Edit
            </TableHeaderCell>
          </TableRow>
        </TableHeader>
        <TableBody>{renderSemester()}</TableBody>
      </Table>
    </>
  );
}
