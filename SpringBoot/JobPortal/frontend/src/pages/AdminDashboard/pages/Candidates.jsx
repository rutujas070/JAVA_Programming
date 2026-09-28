
import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { api } from "../../../api";

export default function Candidates() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    const load = async () => {
        try {
            setLoading(true);
            setMessage("");

            const data = await api.get("/admin/candidates");

            console.log("Candidates API response:", data);

            setItems(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error("Failed to load candidates:", error);

            setItems([]);
            setMessage(
                error?.message || "Failed to load candidates."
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
            console.error("Failed to change candidate status:", error);

            setMessage(
                error?.message || "Failed to change candidate status."
            );
        }
    };

    const del = async (id) => {
        const confirmed = window.confirm("Delete candidate?");

        if (!confirmed) {
            return;
        }

        try {
            setMessage("");

            await api.del(`/admin/users/${id}`);

            await load();
        } catch (error) {
            console.error("Failed to delete candidate:", error);

            setMessage(
                error?.message || "Failed to delete candidate."
            );
        }
    };

    return (
        <div className="admin-page">

            <Header
                title="Candidate Management"
                description="View and manage registered candidates."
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
                                <th>Candidate</th>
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
                                        Loading candidates...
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
                                        No candidates found.
                                    </td>
                                </tr>
                            ) : (
                                items.map((u) => {

                                    const name = u?.name || "Unknown";
                                    const email = u?.email || "-";
                                    const enabled = Boolean(u?.enabled);

                                    return (
                                        <tr key={u.id}>

                                            <td>
                                                <div className="admin-user-cell">

                                                    <div className="admin-user-avatar">
                                                        {name
                                                            .slice(0, 2)
                                                            .toUpperCase()}
                                                    </div>

                                                    <strong>
                                                        {name}
                                                    </strong>

                                                </div>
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

                                                    <button
                                                        type="button"
                                                        className="delete"
                                                        onClick={() =>
                                                            del(u.id)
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

