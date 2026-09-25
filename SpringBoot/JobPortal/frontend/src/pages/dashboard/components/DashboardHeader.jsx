import React from "react";

const DashboardHeader = ({
  title,
  description,
  buttonText,
  buttonAction
}) => {

  return (
    <div className="dashboard-header">

      <div className="dashboard-header-left">

        <h1>
          {title}
        </h1>

        <p>
          {description}
        </p>

      </div>


      {buttonText && (

        <div className="dashboard-header-right">

          <button
            className="primary-btn"
            onClick={buttonAction}
          >
            <span className="btn-icon">
              +
            </span>

            {buttonText}

          </button>

        </div>

      )}

    </div>
  );
};

export default DashboardHeader;