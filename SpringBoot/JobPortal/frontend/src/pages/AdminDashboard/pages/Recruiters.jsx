
import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { api } from "../../../api";

export default function Recruiters() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    const load = async () => {
        try {
            setLoading(true);
            setMessage("");

            const data = await api.get("/admin/recruiters");

            console.log("Recruiters API response:", data);

            setItems(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error("Failed to load recruiters:", error);

            setItems([]);
            setMessage(
                error?.message || "Failed to load recruiters."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        load();
    }, []);

    const toggle = async (id, enabled) => {
        try {
            setMessage("");

            await api.patch(
                `/admin/users/${id}/status?enabled=${enabled}`
            );

            await load();
        } catch (error) {
            console.error(
                "Failed to change recruiter status:",
                error
            );

            setMessage(
                error?.message ||
                    "Failed to change recruiter status."
            );
        }
    };

    return (
        <div className="admin-page">

            <Header
                title="Recruiter Management"
                description="View and manage registered recruiters."
            />

            <div className="admin-table-card">

                {message && (
                    <div className="admin-error-message">
                        {message}
                    </div>
                )}

                <div className="admin-table-wrapper">

                    <table className="admin-table">

                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>

                            {loading ? (
                                <tr>
                                    <td
                                        colSpan="4"
                                        style={{
                                            textAlign: "center",
                                            padding: "30px"
                                        }}
                                    >
                                        Loading recruiters...
                                    </td>
                                </tr>
                            ) : items.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan="4"
                                        style={{
                                            textAlign: "center",
                                            padding: "30px"
                                        }}
                                    >
                                        No recruiters found.
                                    </td>
                                </tr>
                            ) : (
                                items.map((u) => {

                                    const name =
                                        u?.name || "Unknown";

                                    const email =
                                        u?.email || "-";

                                    const enabled =
                                        Boolean(u?.enabled);

                                    return (
                                        <tr key={u.id}>

                                            <td>
                                                {name}
                                            </td>

                                            <td>
                                                {email}
                                            </td>

                                            <td>
                                                <span
                                                    className={
                                                        enabled
                                                            ? "admin-status active"
                                                            : "admin-status inactive"
                                                    }
                                                >
                                                    {enabled
                                                        ? "Active"
                                                        : "Inactive"}
                                                </span>
                                            </td>

                                            <td>
                                                <div className="admin-action-buttons">

                                                    <button
                                                        type="button"
                                                        className="edit"
                                                        onClick={() =>
                                                            toggle(
                                                                u.id,
                                                                !enabled
                                                            )
                                                        }
                                                    >
                                                        {enabled
                                                            ? "Deactivate"
                                                            : "Activate"}
                                                    </button>

                                                </div>
                                            </td>

                                        </tr>
                                    );
                                })
                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}

