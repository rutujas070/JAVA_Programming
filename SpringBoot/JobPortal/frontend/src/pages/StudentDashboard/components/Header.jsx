import React from "react";

const Header = ({
  title,
  description,
  buttonText,
  buttonAction,
}) => {
  return (
    <div className="student-header">

      <div>

        <h1>
          {title}
        </h1>

        <p>
          {description}
        </p>

      </div>

      {buttonText && (
        <button
          className="student-primary-btn"
          onClick={buttonAction}
        >
          {buttonText}
        </button>
      )}

    </div>
  );
};

export default Header;