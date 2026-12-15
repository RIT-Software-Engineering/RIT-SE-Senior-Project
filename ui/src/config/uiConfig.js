const uiConfig = {
  app: {
    name: "Senior Project Portal",
    orgName: "RIT Software Engineering",
    departmentName: "Golisano College of Computing & Information Sciences",
    url: {
      API_GET_HTML: "/api/getHtml",
    },
    logoLight: "/assets/logo-light.png",
    logoDark: "/assets/logo-dark.png",
  },
  recentActivity: {
    enabled: true,

    timeLogSummary: {
      enabled: true,
      title: "Time Log Summary",
      showLogTimeButton: true,
      includeCurrentUser: true,
    },

    activityFeed: {
      enabled: true,
      title: "Recent Activity",
      maxVisible: 3,
      allowDismiss: true,
      showOverdueActions: true,
      showActionSubmissions: true,
      includeCurrentUser: true,
    },
  },
  logoPath:
    "/assets/Golisano_College of_Computing_and_Information_Sciences_LOGO.jpg",
  footers: {
    loggedOut: {
      address:
        "Department of Software Engineering\nGolisano Building 70, Room 1690\n134 Lomb Memorial Drive\nRochester, NY 14623-5608",
      email: "seniorprojects@se.rit.edu",
      copyright: "Rochester Institute of Technology, All Rights Reserved",
    },
    loggedIn: {
      copyright: "Rochester Institute of Technology, All Rights Reserved",
      version: "1.10.1",
      githubLink:
        "https://github.com/RIT-Software-Engineering/RIT-SE-Senior-Project",
    },
  },
  awards: {
    Excellence: {
      name: "Excellence",
      sqlName: "outstanding",
      color: "#009CBD",
      textColor: "#000",
    },
    Creativity: {
      name: "Creativity",
      sqlName: "creative",
      color: "#F6BE00",
      textColor: "#000",
    },
  },
  terms: {
    //based on zero-indexing
    spring: {
      start: 0,
      end: 4,
    },
    summer: {
      start: 4,
      end: 7,
    },
    fall: {
      start: 7,
      end: 11,
    },
  },
  defaultTheme: "light",
};

module.exports = uiConfig;
