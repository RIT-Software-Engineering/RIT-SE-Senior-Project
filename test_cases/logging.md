# Logging

[TEST CASES](readme.md)

## Covers

- [Time logs](#time-logs)
- [Action Logs](#action-logs)
- [Sponsor Notes](#sponsor-notes)

## Time logs

### Student Adding to Time Log

1. To keep track of hours worked in senior projects, this system provides functionality that allows students to log their worked hours within the last 14 days. This functionality is within the “Logging” tab of the system. Students can see the logs of their projects, coaches can see the logs of the projects that they are coaching, and admins can see all of the logs for all of the projects. First, sign in as a [student](authentication.md#validating-student-sign-in) and verify that they can only see the time logs of the project that they are in. Below is an example logging tab.
   ![Logging Tab 1 ](images/loggingtab1.png)

2. To create a time log, press the Log Project Time button in the top right corner of the tab
   ![Logging Tab 2](images/loggingtab2.png)

3. Proceed to fill out the proceeding time log modal and validate that only times between 1 minute and 10 hours are accepted and that the date of logging is within the last 14 days.

4. A validation pop-up should appear, and the bottom time log report should be correctly updated
   ![Logging Tab 3](images/loggingtab3.png)
   ![Logging Tab 4](images/loggingtab4.png)

5. The new log should also be visible to other users in the project and should appear slightly bolded and highlighted.
   ![Logging Tab 5](images/loggingtab5.png)

### Deleting Time Logs

1. For tampering protection, time logs cannot be edited directly however, they can be deleted. They can only be deleted by the student that makes them and will appear red to all users who can see the time log. Sign in to a [student](authentication.md#validating-student-sign-in) account with preexisting or [newly created](#student-adding-to-time-log) time logs

2. On a time log that was created by the signed in user press the view button (eye) to show the time log's details, and press the delete button.
   ![Delete Time Log 1](images/deletetimelog1.png)

3. The time log should immediately turn red for the signed-in user.
   ![Delete Time Log 2](images/deletetimelog2.png)

4. Additionally, the time log should appear red in the sign-ins of other users of the project like other [students](authentication.md#validating-student-sign-in), the [coach](authentication.md#validating-coach-sign-in) of the project, and [admins](users.md#view-only-admins).

### Time Tracking

1. For every additional [time log](#time-logs) the resultant total hours should be updated. Weekly Average Hours only accounts for hours logged for before the current week. Confirm this by adding or deleting a large variety of time logs for some students in a specific project of your choosing. Below is an example table, and note that the values should dynamically update.
   ![Time Log Table](images/timelogtable.png)

2. Additionally, the Time Log Report should dynamically update and correctly show when time logs were made by students.  
   ![Time Log Report](images/timelogreport.png)

3. Weekly Average Hours should only include completed weeks of the semester. The current incomplete week should not contribute to the displayed average even if time has already been logged during that week.

4. A completed week where no active time has been logged by any student on the project should not be included when calculating Weekly Average Hours. This prevents weeks before a project's work begins from artificially lowering every student's average.

5. To verify the calculation, create or use data across several completed weeks. For example, if a student logged 4 hours, 0 hours, and 2 hours across three completed project-active weeks, their Weekly Average Hours should be `(4 + 0 + 2) / 3 = 2`. If an additional completed week contains 0 hours across the entire project, that week should not change the student's average.

6. Confirm that the Weekly Average Hours value displayed in the Logging tab matches the Weekly Average value displayed in the Dashboard's [Time Log Summary](dashboard.md#time-log-summary).

### Admin Visibility

1. When signed in as an admin, all time logs across all projects should be visible within the logging tab.  
   ![Admin Time Log visibility 1](images/admintimelogvisibility1.png)

2. When [mock signing](admin.md#mocking-users) in as an admin the page should refresh automatically with and only display the time logs and action submissions of the respective coach’s or student’s projects. Below is an example of mock signing in as a coach who is currently coaching two in progress projects and as we can see only the time logs of those two projects are visible.
   ![Admin Time Log visibility 2](images/admintimelogvisibility2.png)

This should also apply to mock signing in as a student. Below is an example of mock signing in as a student who is currently in one in progress project and as we can see only the time logs of that one project are visible.
![Admin Time Log visibility 3](images/admintimelogvisibility3.png)

## Action Logs

1. All users, except view-only [coaches](users.md#view-only-coaches) and view-only [students](users.md#view-only-students), have access to a log of all action submissions in the “Logging” tab under the Action Submissions view.
   ![Action Submissions Log 1](images/actionsubmissionslog1.png)

2. The amount of actions shown to each user is based on their preexisting access levels ie, admins can see everything (as shown above), coaches can see all of their projects, and students can only see their own projects.

3. Similarly to [time logs](#time-logs), these submissions also have visibility locks on their submission details. Students can only see the details of their own submissions and team submissions. Coaches can see all submissions details in their project, and admins can see everything.

## Sponsor Notes

1. Sponsor notes can be added by [admins](authentication.md#validating-admin-sign-in) and [coaches](authentication.md#validating-coach-sign-in) alike. For this example, we will first start by adding a note from a signed-in coach. As a signed in coach navigate to the Sponsors tab and select a sponsor of your choice and press the view button to bring up the sponsor's details.
   ![Sponsor Notes 1](images/sponsornotes1.png)
   ![Sponsor Notes 2](images/sponsornotes2.png)

2. In the summary view of the sponsor add a new recognizable Sponsor Note like “This Sponsor has no projects” by clicking on the “+” button and submitting a new note.
   ![Sponsor Notes 3](images/sponsornotes3.png)

3. A successful pop-up should appear, and the new note should be visible in the modal (you should not need to close and press view to see the updated note).
   ![Sponsor Notes 4](images/sponsornotes4.png)
   ![Sponsor Notes 5](images/sponsornotes5.png)

4. Now sign out of the coach and sign in as an admin. If we go to the same sponsor under the same sponsors tab we should be able to see the new note alongside the respective coach that had made the note.
   ![Sponsor Notes 6](images/sponsornotes6.png)

5. Additionally if we navigate to the admin tab and edit the sponsor, we should see the same note.
   ![Sponsor Notes 7](images/sponsornotes7.png)

6. Before closing out of the editing modal add a new note as an admin in the editing sponsor modal and verify that it can be seen in the editing modal.
   ![Sponsor Notes 8](images/sponsornotes8.png)

7. Now sign back in as a coach and verify that the admin created note can be seen by the coach.
   ![Sponsor Notes 9](images/sponsornotes9.png)
