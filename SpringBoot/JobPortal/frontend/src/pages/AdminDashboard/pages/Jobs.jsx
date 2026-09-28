
import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { api } from "../../../api";

export default function Jobs() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    const load = async () => {
        try {
            setLoading(true);
            setMessage("");

            const data = await api.get("/admin/jobs");

            console.log("Admin jobs API response:", data);

            setItems(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error("Failed to load jobs:", error);

            setItems([]);
            setMessage(
                error?.message || "Failed to load jobs."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        load();
    }, []);

    const del = async (id) => {
        const confirmed = window.confirm("Delete job?");

        if (!confirmed) {
            return;
        }

        try {
            setMessage("");

            await api.del(`/admin/jobs/${id}`);

            await load();
        } catch (error) {
            console.error("Failed to delete job:", error);

            setMessage(
                error?.message || "Failed to delete job."
            );
        }
    };

    return (
        <div className="admin-page">

            <Header
                title="Job Management"
                description="View and manage all posted jobs."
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
                                <th>Title</th>
                                <th>Company</th>
                                <th>Location</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>

                            {loading ? (
                                <tr>
                                    <td
                                        colSpan="5"
                                        style={{
                                            textAlign: "center",
                                            padding: "30px"
                                        }}
                                    >
                                        Loading jobs...
                                    </td>
                                </tr>
                            ) : items.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan="5"
                                        style={{
                                            textAlign: "center",
                                            padding: "30px"
                                        }}
                                    >
                                        No jobs found.
                                    </td>
                                </tr>
                            ) : (
                                items.map((j) => {

                                    const title =
                                        j?.title || "-";

                                    const company =
                                        j?.company || "-";

                                    const location =
                                        j?.location || "-";

                                    const status =
                                        j?.status || "-";

                                    return (
                                        <tr key={j.id}>

                                            <td>
                                                {title}
                                            </td>

                                            <td>
                                                {company}
                                            </td>

                                            <td>
                                                {location}
                                            </td>

                                            <td>
                                                <span
                                                    className={
                                                        status.toUpperCase() ===
                                                        "ACTIVE"
                                                            ? "admin-status active"
                                                            : "admin-status inactive"
                                                    }
                                                >
                                                    {status}
                                                </span>
                                            </td>

                                            <td>
                                                <div className="admin-action-buttons">

                                                    <button
                                                        type="button"
                                                        className="delete"
                                                        onClick={() =>
                                                            del(j.id)
                                                        }
                                                    >
                                                        Delete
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

