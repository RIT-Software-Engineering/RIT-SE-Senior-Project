# Browse

[TEST CASES](readme.md)

## Covers

- [Browse All Projects](#browse-all-projects)
- [Filtering](#filtering)

## Browse All Projects

1. This page can be used to view all projects regardless of status. Under the projects are arrows and the page number out of all pages. The user should be able to use the arrows to navigate to other pages, and the current page number should update accordingly.
   ![Browse All Projects 1](images/browseallprojects1.png)

2. On the first page, the left arrow should be disabled and greyed out, and on the last page, the right arrow should be disabled and greyed out.
   ![Browse All Projects 1](images/browseallprojects1.png)
   ![Browse All Projects 2](images/browseallprojects2.png)

3. The projects should be paginated so that every page up to the last one should have exactly nine projects and the last page should have nine projects at most.
   ![Browse All Projects 3](images/browseallprojects3.png)

4. When the screen width is larger than 1175px, the project cards should display in rows of three.
   ![Browse All Projects 4](images/browseallprojects4.png)

5. When the screen width is smaller than 1175px and larger than 700px, the project cards should display in rows of two.
   ![Browse All Projects 5](images/browseallprojects5.png)

6. When the screen width is smaller than 1000px, the search bar and dropdown filters should stack on top of each other.
   ![Browse All Projects 6](images/browseallprojects6.png)

7. When the screen width is smaller than 700px, the project cards should be stacked in a single column.
   ![Browse All Projects 7](images/browseallprojects7.png)

8. The current page number and total page number should remain the same regardless of screen width.

9. Some projects will have an award associated with it. If a project has one award, then there should be an award ribbon under the project title in the award's configured color. If it has two awards, a ribbon for each award should display on top of each other. If the user navigates to the "Admin" tab, opens the "Archive" accordion, and updates the award tags on a project, then the ribbons should update on the carousel.
   ![Browse All Projects 8](images/browseallprojects8.png)

10. When the site is in dark mode theme, the styling should update accordingly.
    ![Browse All Projects 9](images/browseallprojects9.png)

## Filtering

1. The user is able to filter through projects by selecting start and end dates. Selecting any start date and any end date should only display projects that have been active at any point during the selected time period.
   ![Filtering 1](images/filtering1.png)

2. Having a defined start date and empty end date should effectively set the time period as the start date to today, and the projects should update accordingly.
   ![Filtering 2](images/filtering2.png)

3. Having an empty start date and defined end date should effectively set the time period as the start date of the earliest project to the end date, and the projects should update accordingly.
   ![Filtering 3](images/filtering3.png)

4. When the user clicks on the Award dropdown, all available awards as well as an All option should appear. Clicking an award should update the results so that only projects that are marked with that award appear.
   ![Filtering 4](images/filtering4.png)

5. After clicking an award, clicking All should return to displaying all projects regardless of award status.

6. Typing in a word into the search bar should update the results so that only projects that have the input in the title, description, date, or keywords appear.
   ![Filtering 5](images/filtering5.png)

7. Using filters that do not apply to any project should result in no projects being displayed as well as "No Matching Results" in the grid area, the pagination numbers not being visible, and both arrows disabled. This can be done by typing random letters into the search bar.
   ![Filtering 6](images/filtering6.png)
