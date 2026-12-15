import React, { useState, useContext, useEffect } from "react";
import { useHistory, useLocation } from "react-router-dom";
import { Button, Modal, Sidebar, Menu, Icon } from "semantic-ui-react";
import DevSignInModalContent from "../../util/components/DevSignInModalContent";
import "../../../css/containers/header.css";
import "../../../css/utils/responsive.css";
import { config } from "../../util/functions/constants";
import { UserContext } from "../../util/functions/UserContext";
import { SecureFetch } from "../../util/functions/secureFetch";
import { resolveDarkMode } from "../../util/functions/darkMode";
import ProfileModal from "./profileModal";
import ProfileCircle from "../../util/components/ProfileCircle";
import uiConfig from "../../../config/uiConfig";
import SELogoDarkMode from "../../../Assets/gccis_dark.png";
import SELogoLightMode from "../../../Assets/gccis_light.png";

function Header() {
  const history = useHistory();
  const location = useLocation();
  const [visible, setVisible] = useState(false);
  const { user } = useContext(UserContext);
  const darkModePreference =
    user?.profile_info?.dark_mode ?? uiConfig.defaultTheme;

  const [darkMode, setDarkMode] = useState(() =>
    resolveDarkMode(darkModePreference),
  );

  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    setSignedIn(Object.keys(user).length !== 0);
  }, [user]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const updateDarkMode = () => {
      const isDark = resolveDarkMode(darkModePreference);

      setDarkMode(isDark);
      document.body.classList.toggle("dark-mode", isDark);
    };

    updateDarkMode();
    mediaQuery.addEventListener("change", updateDarkMode);

    return () => {
      mediaQuery.removeEventListener("change", updateDarkMode);
    };
  }, [darkModePreference]);

  const [profileModalOpen, setProfileModalOpen] = useState(false);

  const signInOutBtnText = signedIn ? `Sign Out, ${user.fname}` : "RIT Login";
  const devSignInBtnText = signedIn ? `DEV Sign Out` : "DEV Sign In";
  const signInOut = () => {
    if (signedIn) {
      SecureFetch(config.url.API_LOGOUT)
        .then((response) => {
          if (response.ok) {
            window.location.href = config.url.LOGOUT_SUCCESS;
          } else {
            alert("Unknown error: Logout failed");
          }
        })
        .catch((err) => {
          alert("An error occurred");
          console.error(err);
        });
    } else {
      window.location.href = config.url.API_LOGIN;
    }
  };

  const isActive = (path) =>
    path === "/"
      ? location.pathname === "/"
      : location.pathname.startsWith(path);

  const renderNavButtons = () => {
    return (
      <>
        <div id="nav-buttons" className="ui right floated buttons">
          {
            <>
              <Button
                className={`ui button ${isActive("/") ? "active" : ""}`}
                onClick={() => {
                  history.push("/");
                }}
              >
                HOME
              </Button>
              <Button
                className={`ui button ${isActive("/projects") ? "active" : ""}`}
                onClick={() => {
                  history.push("/projects");
                }}
              >
                ALL PROJECTS
              </Button>
              {signedIn ? (
                <Button
                  className="ui button"
                  onClick={() => {
                    history.push("/dashboard");
                  }}
                >
                  DASHBOARD
                </Button>
              ) : (
                <></>
              )}
              <Button
                className={`ui button ${isActive("/sponsor") ? "active" : ""}`}
                onClick={() => {
                  history.push("/sponsor");
                }}
              >
                SPONSOR A PROJECT
              </Button>
              {signedIn && (
                <Button
                  className={`ui button ${isActive("/dashboard") ? "active" : ""}`}
                  onClick={() => {
                    history.push("/dashboard");
                  }}
                >
                  DASHBOARD
                </Button>
              )}
            </>
          }
        </div>
      </>
    );
  };

  const renderSignInButton = () => {
    let buttonClassName;
    if (signedIn) {
      buttonClassName = "ui button";
    } else {
      buttonClassName = "ui button-secondary";
    }
    return (
      <>
        <div id="nav-buttons" className="ui right floated buttons">
          {process.env.REACT_APP_NODE_ENV === "production" ? (
            <Button onClick={signInOut} className={buttonClassName}>
              <Icon name="sign-in" />
              {signInOutBtnText}
            </Button>
          ) : (
            <Modal
              closeOnDimmerClick={false}
              className={"dev-sign-in-modal"}
              trigger={
                <Button className={buttonClassName} style={{ height: "43px" }}>
                  <Icon name="sign-in" />
                  {devSignInBtnText}
                </Button>
              }
              header="Developer Menu"
              content={{
                content: <DevSignInModalContent />,
              }}
              actions={["Cancel"]}
            />
          )}
          {signedIn && (
            <Button
              className="ui button"
              onClick={() => setProfileModalOpen(true)}
            >
              <span className="header-span">
                <ProfileCircle user={user} size="tiny" />
                <span className="header-profile">Profile</span>
              </span>
            </Button>
          )}
        </div>
      </>
    );
  };

  return (
    <>
      <div id="header">
        <div id="navbar">
          {renderNavButtons()}
          <ProfileModal
            open={profileModalOpen}
            onClose={() => setProfileModalOpen(false)}
            user={user}
          />
          {renderSignInButton()}
        </div>
        <div className="header-nav">
          <img
            src={darkMode ? SELogoDarkMode : SELogoLightMode}
            alt={uiConfig.app.orgName}
            className="header-dark"
            href={"/"}
            onClick={() => {
              history.push("/");
              // Delete all cookies
              let cookies = document.cookie.split(";");
              cookies.forEach(
                (cookie) => (document.cookie = cookie + ";max-age=0"),
              );
              window.location.reload();
            }}
          />
          <span
            className="header-cookies"
            href={"/"}
            onClick={() => {
              history.push("/");
              // Delete all cookies
              let cookies = document.cookie.split(";");
              cookies.forEach(
                (cookie) => (document.cookie = cookie + ";max-age=0"),
              );
              window.location.reload();
            }}
          ></span>

          <div id="hamburger-menu" className="ui right floated buttons">
            <Button
              basic
              className="header-button"
              icon
              onClick={() => setVisible(true)}
            >
              <Icon
                name="bars"
                style={{
                  fontSize: "20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              />
            </Button>
          </div>
        </div>
        <div className="header-divider" />
      </div>

      <Sidebar
        id="sidebar"
        as={Menu}
        animation="overlay"
        direction="right"
        visible={visible}
        onHide={() => setVisible(false)}
        vertical
        inverted
      >
        <Menu.Item>
          <Button
            fluid
            onClick={() => {
              setVisible(false);
              history.push("/");
            }}
          >
            Home
          </Button>
        </Menu.Item>
        <Menu.Item>
          <Button
            fluid
            onClick={() => {
              setVisible(false);
              history.push("/projects");
            }}
          >
            Projects
          </Button>
        </Menu.Item>
        {signedIn && (
          <Menu.Item>
            <Button
              fluid
              onClick={() => {
                setVisible(false);
                history.push("/dashboard");
              }}
            >
              Dashboard
            </Button>
          </Menu.Item>
        )}
        <Menu.Item>
          <Button
            fluid
            onClick={() => {
              setVisible(false);
              history.push("/sponsor");
            }}
          >
            Sponsor a Project
          </Button>
        </Menu.Item>
        <Menu.Item>
          <Button
            fluid
            onClick={() => {
              setVisible(false);
              setProfileModalOpen(true);
            }}
          >
            Profile
          </Button>
        </Menu.Item>
        {process.env.REACT_APP_NODE_ENV === "production" ? (
          <Menu.Item>
            <Button
              fluid
              onClick={() => {
                setVisible(false);
                signInOut();
              }}
            >
              {signInOutBtnText}
            </Button>
          </Menu.Item>
        ) : (
          <Menu.Item>
            <Modal
              closeOnDimmerClick={false}
              className={"sticky"}
              trigger={<Button fluid>Dev Sign in/out</Button>}
              header="Sign in/Sign Out"
              content={{
                content: <DevSignInModalContent />,
              }}
              actions={["Cancel"]}
            />
          </Menu.Item>
        )}
      </Sidebar>
    </>
  );
}

export default Header;
