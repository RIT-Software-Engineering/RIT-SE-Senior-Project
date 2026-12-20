import "./../../../css/utils/profile.css";
import "./../../../css/utils/tooltip.css";
import React, { useState, useEffect, useContext } from "react";
import { Popup } from "semantic-ui-react";
import { SecureFetch } from "../functions/secureFetch";
import { config } from "../functions/constants";
import { UserContext } from "../functions/UserContext";

const profileRequests = new WeakMap();

function getProfile(viewer, id) {
  if (!profileRequests.has(viewer)) profileRequests.set(viewer, new Map());
  const profiles = profileRequests.get(viewer);
  const cached = profiles.get(id);
  if (cached && cached.expires > Date.now()) return cached.request;

  const request = SecureFetch(
    `${config.url.API_GET_ADDITIONAL_INFO}?system_id=${encodeURIComponent(id)}`,
  )
    .then((response) => response.json())
    .catch((error) => {
      profiles.delete(id);
      throw error;
    });
  profiles.set(id, { request, expires: Date.now() + 30000 });
  return request;
}

export default function ProfileCircle(props) {
  const {
    user,
    name,
    isStudent = true,
    size = "small",
    style = {},
    className = "",
    bgImage = null,
    showFullName = false,
    pill = false,
    pillColor = "var(--bg-primary)",
    textUnderlined = false,
    clickable = false,
    allowInfo = false,
  } = props;

  // Auto-detect coach role if name contains "Coach"
  // and isStudent wasn't explicitly set to false
  const actualIsStudent =
    isStudent && !(name && name.toLowerCase().includes("coach"));

  const sizes = {
    tiny: { width: "20px", height: "20px", fontSize: "10px" },
    small: { width: "40px", height: "40px", fontSize: "14px" },
    medium: { width: "50px", height: "50px", fontSize: "20px" },
    large: { width: "60px", height: "60px", fontSize: "25px" },
    huge: { width: "80px", height: "80px", fontSize: "30px" },
  };

  const highlightCircle =
    !actualIsStudent || ["admin", "coach"].includes(user?.role);

  const [additionalInfo, setAdditionalInfo] = useState(null);

  const { user: viewer } = useContext(UserContext);
  const isCorA = ["admin", "coach"].includes(viewer?.role);
  const canSeeInfo =
    isCorA ||
    allowInfo ||
    (!!user?.system_id && user.system_id === viewer?.user);

  const [hovered, setHovered] = useState(false);
  const id = user?.system_id;

  useEffect(() => {
    if (!hovered || !id || !canSeeInfo || !viewer) return;
    let cancelled = false;
    getProfile(viewer, id)
      .then((data) => {
        if (!cancelled) setAdditionalInfo({ data, viewer, id });
      })
      .catch((error) =>
        console.error("Error fetching additional user info:", error),
      );
    return () => {
      cancelled = true;
    };
  }, [hovered, id, canSeeInfo, viewer]);

  function randColorFromName(name) {
    const hash = Array.from(name).reduce(
      (acc, char) => acc + char.charCodeAt(0),
      0,
    );
    const hue = (hash * 58) % 360;
    return `hsl(${hue}, 70%, 70%)`;
  }

  function generateInitials(user, name) {
    if (user?.fname && user?.lname) {
      return (
        user.fname.charAt(0).toUpperCase() + user.lname.charAt(0).toUpperCase()
      );
    }

    if (name) {
      const nameParts = name.split(" ").filter((part) => part.length > 0);

      if (nameParts.length === 1) {
        // Single name - take first two characters
        return nameParts[0].substring(0, 2).toUpperCase();
      } else if (nameParts.length >= 2) {
        // Multiple names - first initial and last initial
        return (
          nameParts[0].charAt(0).toUpperCase() +
          nameParts[nameParts.length - 1].charAt(0).toUpperCase()
        );
      }
    }

    return "NA";
  }

  // Safely determine the name used for profile colors
  const colorName = user?.fname || name?.split(" ")[0] || "User";
  const profileElement = (
    <div
      className={`profile-wrapper${pill ? " profile-wrapper-pill" : ""}${
        clickable ? " profile-wrapper-clickable" : ""
      }`}
      style={{
        backgroundColor: pill ? pillColor : "transparent",
        ...style,
      }}
    >
      <div
        className={`profile-circle ${className}`}
        style={{
          "--profile-size": sizes[size]?.width || sizes["small"].width,
          "--profile-font-size":
            sizes[size]?.fontSize || sizes["small"].fontSize,

          backgroundColor:
            actualIsStudent && !["admin", "coach"].includes(user?.role)
              ? randColorFromName(colorName)
              : "var(--bg-secondary)",

          border: highlightCircle
            ? `2px solid ${randColorFromName(colorName)}`
            : "none",
        }}
      >
        {bgImage ? (
          <img src={bgImage} alt="Profile Background" className="profile-img" />
        ) : (
          <div
            className={`profile-initials${
              highlightCircle ? " profile-initials-highlighted" : ""
            }`}
          >
            {generateInitials(user, name)}
          </div>
        )}
      </div>

      {showFullName && (
        <span
          className={`profile-name${
            textUnderlined ? " profile-name-underlined" : ""
          }`}
          style={{
            marginLeft: "5px",
            fontStyle: "normal",
            textDecoration: textUnderlined ? "underline" : "none",

            // v1.8.5: Allow full names to display
            // instead of truncating tiny profile names
            whiteSpace: "normal",
            overflowWrap: "break-word",
            overflow: "visible",
            textOverflow: "clip",
            maxWidth: "none",

            display: size === "tiny" ? "inline-block" : "inline",
          }}
        >
          {name || (user ? `${user.fname} ${user.lname}` : "User")}
        </span>
      )}
    </div>
  );

  const data =
    additionalInfo?.viewer === viewer && additionalInfo?.id === id
      ? additionalInfo?.data
      : null;
  const contact = data?.contact;
  const info = data?.additional_info;

  if (!canSeeInfo || !id) {
    return profileElement;
  }

  return (
    <Popup
      on="hover"
      open={hovered && Boolean(contact?.value || info)}
      onOpen={() => setHovered(true)}
      onClose={() => setHovered(false)}
      trigger={profileElement}
      className="universal-tooltip"
      content={
        <div>
          {name || (user ? `${user.fname} ${user.lname}` : "User")}
          {contact?.value && (
            <div>
              {contact.label}: {contact.value}
            </div>
          )}
          {info && <div className="profile-hover">Additional Info: {info}</div>}
        </div>
      }
    />
  );
}
