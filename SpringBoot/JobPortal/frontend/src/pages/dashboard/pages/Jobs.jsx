import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardHeader from "../components/DashboardHeader";
import { api } from "../../../api";

const RJobs = () => {
    const [jobs, setJobs] = useState([]);
    const [msg, setMsg] = useState("");

    const nav = useNavigate();

    const load = async () => {
        try {
            setMsg("");

            const data = await api.get("/recruiter/jobs");
            setJobs(data);
        } catch (e) {
            console.error("Failed to load jobs:", e);
            setJobs([]);
            setMsg(e?.message || "Failed to load jobs.");
        }
    };

    useEffect(() => {
        load();
    }, []);

    const del = async (id) => {
        if (!confirm("Delete this job?")) return;

        try {
            await api.del(`/recruiter/jobs/${id}`);
            await load();
        } catch (e) {
            console.error("Failed to delete job:", e);
            setMsg(e?.message || "Failed to delete job.");
        }
    };

    return (
        <>
            <DashboardHeader
                title="My Jobs"
                description="Create, update and manage your job vacancies."
                buttonText="Post Job"
                buttonAction={() => nav("/addjob")}
            />

            {msg && <p>{msg}</p>}

            <div className="dashboard-card">
                <div className="job-list">
                    {jobs.map((j) => (
                        <div className="job-item" key={j.id}>
                            <div className="job-info">
                                <div className="job-title-row">
                                    <h3>{j.title}</h3>

                                    <span className="status-badge status-active">
                                        {j.status}
                                    </span>
                                </div>

                                <div className="job-company">
                                    {j.company}
                                </div>

                                <div className="job-meta">
                                    <span>📍 {j.location}</span>
                                    <span>💰 {j.salary}</span>
                                    <span>💼 {j.jobType}</span>
                                </div>
                            </div>

                            <div className="job-actions">
                                <button
                                    className="small-btn"
                                    onClick={() => nav("/applicants")}
                                >
                                    Applicants
                                </button>

                                <button
                                    className="icon-btn delete"
                                    onClick={() => del(j.id)}
                                >
                                    🗑
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {!jobs.length && (
                    <p>No jobs posted yet.</p>
                )}
            </div>
        </>
    );
};

export default RJobs;