import React from "react";

import Header from "../components/Header";

const Admins = () => {

  const admins = [
    {
      id: 1,
      name: "Super Admin",
      email: "superadmin@recruithub.com",
      role: "Super Admin",
      status: "Active"
    },
    {
      id: 2,
      name: "HR Admin",
      email: "hradmin@recruithub.com",
      role: "HR Admin",
      status: "Active"
    },
    {
      id: 3,
      name: "Content Admin",
      email: "content@recruithub.com",
      role: "Content Admin",
      status: "Active"
    }
  ];


  return (
    <div className="admin-page">

      <Header
        title="Admin Management"
        description="Manage administrators and their access."
      />


      <div className="admin-page-actions">

        <button className="admin-primary-btn">
          + Add Admin
        </button>

      </div>


      <div className="admin-table-card">

        <div className="admin-table-wrapper">

          <table className="admin-table">

            <thead>

              <tr>
                <th>Administrator</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Action</th>
              </tr>

            </thead>


            <tbody>

              {admins.map((admin) => (

                <tr key={admin.id}>

                  <td>

                    <div className="admin-user-cell">

                      <div className="admin-user-avatar">
                        {admin.name
                          .substring(0, 2)
                          .toUpperCase()}
                      </div>

                      <strong>
                        {admin.name}
                      </strong>

                    </div>

                  </td>


                  <td>
                    {admin.email}
                  </td>


                  <td>
                    {admin.role}
                  </td>


                  <td>

                    <span className="admin-status active">
                      {admin.status}
                    </span>

                  </td>


                  <td>

                    <div className="admin-action-buttons">

                      <button className="view">
                        View
                      </button>

                      <button className="edit">
                        Edit
                      </button>

                      <button className="delete">
                        Delete
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default Admins;