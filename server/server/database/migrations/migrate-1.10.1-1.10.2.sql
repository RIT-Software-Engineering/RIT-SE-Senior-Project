INSERT INTO
    page_html (name, html)
VALUES
    (
        'secondaryInfoLeftPanel',
        '<div>
                <p>
                    Want to sponsor a project?<br/> Submit our proposal form here.
                </p>
                <div class="row">
                    <button id="proposalBtn" class="button homepage-button" onClick="clickHandler()">
                        Sponsor a Project
                    </button>
                    <script>
                        function clickHandler() {
                            window.location.href = window.location.origin + "/proposal-form";
                        }
                    </script>
                </div>
        </div>
        '
    ),
    (
        'secondaryInfoRightPanel',
        '<div>
            <p>
                External sponsors, both corporate and non-profit, submit proposals that small teams of students will work on.
                <br/><br/>
                Over the course of two terms, each team works with a project sponsor, applying the software engineering skills that the students learned in the classroom and on co-op. They carry the project from inception through an entire software development lifecycle. The end result is a functional software tool ready for use by the sponsor&#39;s organization. 
            </p>
        </div>
        '
    ),
    (
        'currentProjectsPanel',
        '<h2>What Our Students Are Working On</h2>'
    ),
    (
        'additionalInfoPanel',
        '<h1>Congratulations To Our Recent Graduates!</h1>'
    ),
    (
  'loggedOutFooter',
  "<div id='bringMeDownSignedIn' class='ui container stackable grid'>
      <div class='three column row'>
          <div class='column'>
              <img src='/assets/logo.jpg' alt={uiConfig.app.departmentName} style='max-width:200px; width:100%; height:auto;' />
          </div>
          <div class='column'>
              <p>
                  Department of Software Engineering<br/>
                  Golisano Building 70, Room 1690<br/>
                  134 Lomb Memorial Drive<br/>
                  Rochester, NY 14623-5608
              </p>
          </div>
          <div class='column'>
              <p>
                  <i class='ui mail icon'></i>
                  <a href='mailto:seniorprojects@se.rit.edu'>seniorprojects@se.rit.edu</a>
              </p>
          </div>
      </div>
      <div class='centered row' style='text-align:center;'>
          <p>&copy; " || strftime('%Y','now') || " Rochester Institute of Technology, All Rights Reserved</p>
      </div>
  </div>"
),
(
  'loggedInFooter',
  "<div id='bringMeDown' class='ui container stackable grid'>
      <div class='two column row'>
          <div class='column'>
              <h5 id='copyright'>
                <i class='ui icon copyright'></i>
                " || strftime('%Y','now') || " Rochester Institute of Technology, All Rights Reserved
              </h5>
          </div>
      </div>
  </div>"
);