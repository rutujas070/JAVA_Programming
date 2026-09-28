
import React, { useEffect, useState } from "react";
import DashboardHeader from "../components/DashboardHeader";
import { api } from "../../../api";

const RApplicants = () => {
    const [apps, setApps] = useState([]);
    const [msg, setMsg] = useState("");

    const load = async () => {
        try {
            setMsg("");

            const data = await api.get("/recruiter/applicants");
            setApps(data);
        } catch (e) {
            console.error("Failed to load applicants:", e);
            setApps([]);
            setMsg(e?.message || "Failed to load applicants.");
        }
    };

    useEffect(() => {
        load();
    }, []);

    const status = async (id, s) => {
        try {
            await api.patch(
                `/recruiter/applicants/${id}/status?status=${encodeURIComponent(s)}`
            );

            await load();
        } catch (e) {
            console.error("Failed to update applicant status:", e);
            setMsg(e?.message || "Failed to update applicant status.");
        }
    };

    // ============================
    // VIEW APPLICANT RESUME
    // ============================

    const viewResume = async (applicationId) => {
    try {
        setMsg("");

        const token = localStorage.getItem("jobportal_token");

        if (!token) {
            throw new Error("Please login again.");
        }

        const response = await fetch(
            `http://localhost:8080/api/recruiter/applicants/${applicationId}/resume`,
            {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        if (!response.ok) {
            throw new Error(
                `Resume request failed: ${response.status}`
            );
        }

        const blob = await response.blob();

        if (!blob.size) {
            throw new Error("Resume file is empty.");
        }

        // Convert PDF to Base64
        const reader = new FileReader();

        reader.onloadend = () => {
            const base64PDF = reader.result;

            // Open PDF without blob URL
            const newTab = window.open();

            if (!newTab) {
                throw new Error(
                    "Popup blocked. Please allow popups for localhost."
                );
            }

            newTab.document.write(`
                <!DOCTYPE html>
                <html>
                <head>
                    <title>Candidate Resume</title>
                    <style>
                        html, body {
                            margin: 0;
                            padding: 0;
                            width: 100%;
                            height: 100%;
                            overflow: hidden;
                        }

                        embed {
                            width: 100%;
                            height: 100%;
                            border: none;
                        }
                    </style>
                </head>
                <body>
                    <embed
                        src="${base64PDF}"
                        type="application/pdf"
                    />
                </body>
                </html>
            `);

            newTab.document.close();
        };

        reader.readAsDataURL(blob);

    } catch (e) {
        console.error("Failed to open resume:", e);

        setMsg(
            e?.message || "Unable to open resume."
        );
    }
};

    return (
        <>
            <DashboardHeader
                title="Applicants"
                description="Review candidates who applied for your jobs."
            />

            <div className="dashboard-card">

                <div className="candidate-count">
                    <div className="candidate-count-info">
                        <span>TOTAL APPLICANTS</span>
                        <strong>{apps.length}</strong>
                    </div>
                </div>

                {msg && <p>{msg}</p>}

                <div className="applicant-list">

                    {apps.map((a) => (

                        <div
                            className="applicant-item"
                            key={a.id}
                        >

                            {/* Candidate Avatar */}
                            <div className="applicant-avatar">
                                {a.candidate?.name
                                    ?.slice(0, 2)
                                    .toUpperCase() || "CA"}
                            </div>

                            {/* Candidate Information */}
                            <div className="applicant-info">

                                <h3>
                                    {a.candidate?.name || "Candidate"}
                                </h3>

                                <p>
                                    {a.job?.title || "Job"} •{" "}
                                    {a.candidate?.email || "No email"}
                                </p>

                            </div>

                            {/* Status */}
                            <span
                                className={`status-badge status-${(
                                    a.status || "pending"
                                ).toLowerCase()}`}
                            >
                                {a.status || "PENDING"}
                            </span>

                            {/* Actions */}
                            <div className="applicant-actions">

                                {/* VIEW RESUME */}
                                <button
                                    className="small-btn resume-btn"
                                    onClick={() =>
                                        viewResume(a.id)
                                    }
                                >
                                    View Resume
                                </button>

                                {/* SHORTLIST */}
                                <button
                                    className="small-btn success"
                                    onClick={() =>
                                        status(
                                            a.id,
                                            "SHORTLISTED"
                                        )
                                    }
                                >
                                    Shortlist
                                </button>

                                {/* REJECT */}
                                <button
                                    className="small-btn danger"
                                    onClick={() =>
                                        status(
                                            a.id,
                                            "REJECTED"
                                        )
                                    }
                                >
                                    Reject
                                </button>

                            </div>

                        </div>

                    ))}

                </div>
            </div>
        </>
    );
};

export default RApplicants;
