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

10. When the site is in dark mode (which can be triggered by either changing the browser settings to dark mode or logging in and then clicking the back button), the styling should update accordingly.
    ![Browse All Projects 9](images/browseallprojects9.png)

## Filtering

1. When the user clicks on the Terms dropdown, all available project semesters should appear as options, which are all checked by default. Checking or unchecking should update the results so that all displayed projects were active during at least one of the checked terms.
   ![Filtering 1](images/filtering1.png)

2. When the user clicks on the Status dropdown and clicks Current, only projects that are ongoing should appear (which will be indicated in the project dates).
   ![Filtering 2](images/filtering2.png)

3. After clicking Current, clicking All should return to displaying all projects.

4. When the user clicks on the Award dropdown, all available awards as well as an All option should appear. Clicking an award should update the results so that only projects that are marked with that award appear.
   ![Filtering 3](images/filtering3.png)

5. After clicking an award, clicking All should return to displaying all projects regardless of award status.

6. Typing in a word into the search bar should update the results so that only projects that have the input in the title, description, or keywords appear.
   ![Filtering 4](images/filtering4.png)

7. Using filters that do not apply to any project should result in no projects being displayed as well as "No Matching Results" in the grid area, the pagination numbers not being visible, and both arrows disabled. This can be done by typing random letters into the search bar.
   ![Filtering 5](images/filtering5.png)
