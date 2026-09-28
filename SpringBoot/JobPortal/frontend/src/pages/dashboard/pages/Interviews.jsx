import React, { useEffect, useState } from "react";
import DashboardHeader from "../components/DashboardHeader";
import { api } from "../../../api";

export default function RInterviews() {
    const [items, setItems] = useState([]);
    const [msg, setMsg] = useState("");

    const load = async () => {
        try {
            setMsg("");

            const data = await api.get("/recruiter/interviews");
            setItems(data);
        } catch (e) {
            console.error("Failed to load interviews:", e);
            setItems([]);
            setMsg(e?.message || "Failed to load interviews.");
        }
    };

    useEffect(() => {
        load();
    }, []);

    const handleSelect = async (id) => {
        try {
            // This will be connected to your existing InterviewRequest
            // after matching the exact backend fields.
            await api.put(`/recruiter/interviews/${id}`, {
                status: "SELECTED"
            });

            await load();
        } catch (e) {
            console.error("Failed to select candidate:", e);
            setMsg(e?.message || "Failed to select candidate.");
        }
    };

    const handleReject = async (id) => {
        try {
            // This will be connected to your existing InterviewRequest
            // after matching the exact backend fields.
            await api.put(`/recruiter/interviews/${id}`, {
                status: "REJECTED"
            });

            await load();
        } catch (e) {
            console.error("Failed to reject candidate:", e);
            setMsg(e?.message || "Failed to reject candidate.");
        }
    };

    return (
        <>
            <DashboardHeader
                title="Interviews"
                description="Schedule and manage candidate interviews."
            />

            <div className="dashboard-card">

                <div className="dashboard-card-header">
                    <div>
                        <h2>Upcoming Interviews</h2>
                        <p>Scheduled candidate interviews</p>
                    </div>
                </div>

                {msg && (
                    <p className="dashboard-message">
                        {msg}
                    </p>
                )}

                <div className="interview-list">

                    {items.map((i) => (

                        <div className="interview-item" key={i.id}>

                            <div className="interview-date">
                                <strong>
                                    {i.scheduledAt
                                        ? new Date(
                                              i.scheduledAt
                                          ).getDate()
                                        : "-"}
                                </strong>

                                <small>
                                    {i.scheduledAt
                                        ? new Date(
                                              i.scheduledAt
                                          ).toLocaleString("en", {
                                              month: "short",
                                          })
                                        : ""}
                                </small>
                            </div>

                            <div className="interview-info">

                                <h3>
                                    {i.application?.candidate?.name ||
                                        "Candidate"}
                                </h3>

                                <p>
                                    {i.application?.job?.title ||
                                        "Job"}{" "}
                                    •{" "}
                                    {i.scheduledAt
                                        ? new Date(
                                              i.scheduledAt
                                          ).toLocaleString()
                                        : "Not scheduled"}
                                </p>

                                <span className="interview-type">
                                    {i.interviewType || "Interview"}
                                </span>

                                {i.status && (
                                    <span
                                        className={`interview-status ${
                                            i.status === "SELECTED"
                                                ? "selected"
                                                : i.status === "REJECTED"
                                                ? "rejected"
                                                : "pending"
                                        }`}
                                    >
                                        {i.status}
                                    </span>
                                )}

                            </div>

                            <div className="interview-actions">

                                <button
                                    className="small-btn success"
                                    onClick={() =>
                                        handleSelect(i.id)
                                    }
                                >
                                    Select
                                </button>

                                <button
                                    className="small-btn danger"
                                    onClick={() =>
                                        handleReject(i.id)
                                    }
                                >
                                    Reject
                                </button>

                            </div>

                        </div>

                    ))}

                    {!items.length && !msg && (
                        <p>No interviews scheduled.</p>
                    )}

                </div>
            </div>
        </>
    );
}