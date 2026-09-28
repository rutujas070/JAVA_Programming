
import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { api } from "../../../api";

export default function SApplications() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadApplications = async () => {
        try {
            setError("");
            const data = await api.get("/candidate/applications");
            setItems(data);
        } catch (e) {
            console.error("Failed to load applications:", e);
            setError(e?.message || "Failed to load applications.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadApplications();
    }, []);

    const getStatusClass = (status) => {
        switch (status?.toUpperCase()) {
            case "SELECTED":
                return "application-status selected";

            case "SHORTLISTED":
                return "application-status shortlisted";

            case "REJECTED":
                return "application-status rejected";

            case "PENDING":
                return "application-status pending";

            default:
                return "application-status";
        }
    };

    return (
        <div className="student-page">
            <Header
                title="My Applications"
                description="Track the status and history of your job applications."
            />

            <div className="student-list">

                {error && (
                    <div className="student-card">
                        <p>{error}</p>
                    </div>
                )}

                {loading ? (
                    <div className="student-card">
                        <p>Loading applications...</p>
                    </div>
                ) : items.length > 0 ? (
                    items.map((a) => (
                        <div className="student-card" key={a.id}>

                            <h3>{a.job?.title}</h3>

                            <p>
                                {a.job?.company}
                                {" • "}
                                Applied{" "}
                                {a.appliedAt
                                    ? new Date(
                                          a.appliedAt
                                      ).toLocaleDateString()
                                    : ""}
                            </p>

                            <strong className={getStatusClass(a.status)}>
                                {a.status}
                            </strong>

                        </div>
                    ))
                ) : (
                    <div className="student-card">
                        <p>No applications yet.</p>
                    </div>
                )}

            </div>
        </div>
    );
}

