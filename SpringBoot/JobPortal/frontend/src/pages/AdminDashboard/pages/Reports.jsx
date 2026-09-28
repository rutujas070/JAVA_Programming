
import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { api } from "../../../api";

export default function Reports() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    const load = async () => {
        try {
            setLoading(true);
            setMessage("");

            const data = await api.get("/admin/reports");

            console.log("Reports API response:", data);

            setItems(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error("Failed to load reports:", error);

            setItems([]);
            setMessage(
                error?.message || "Failed to load reports."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        load();
    }, []);

    const close = async (id) => {
        try {
            setMessage("");

            await api.patch(
                `/admin/reports/${id}?status=RESOLVED`
            );

            await load();
        } catch (error) {
            console.error("Failed to resolve report:", error);

            setMessage(
                error?.message || "Failed to resolve report."
            );
        }
    };

    return (
        <div className="admin-page">

            <Header
                title="Reports"
                description="Review reported jobs and resolve issues."
            />

            {message && (
                <div className="admin-error-message">
                    {message}
                </div>
            )}

            <div className="admin-table-card">

                <div className="admin-table-wrapper">

                    <table className="admin-table">

                        <thead>
                            <tr>
                                <th>Job</th>
                                <th>Reason</th>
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
                                        Loading reports...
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
                                        No reports found.
                                    </td>
                                </tr>
                            ) : (
                                items.map((r) => {

                                    const jobTitle =
                                        r?.job?.title || "-";

                                    const reason =
                                        r?.reason || "-";

                                    const status =
                                        r?.status || "-";

                                    const isOpen =
                                        status.toUpperCase() ===
                                        "OPEN";

                                    return (
                                        <tr key={r.id}>

                                            <td>
                                                <strong>
                                                    {jobTitle}
                                                </strong>
                                            </td>

                                            <td>
                                                {reason}
                                            </td>

                                            <td>
                                                <span
                                                    className={
                                                        isOpen
                                                            ? "admin-status report-open"
                                                            : "admin-status report-resolved"
                                                    }
                                                >
                                                    {status}
                                                </span>
                                            </td>

                                            <td>

                                                {isOpen ? (
                                                    <button
                                                        type="button"
                                                        className="resolve-btn"
                                                        onClick={() =>
                                                            close(r.id)
                                                        }
                                                    >
                                                        Resolve
                                                    </button>
                                                ) : (
                                                    <span className="resolved-text">
                                                        Resolved
                                                    </span>
                                                )}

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

