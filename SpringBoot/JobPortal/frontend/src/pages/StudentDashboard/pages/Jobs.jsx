
import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { api } from "../../../api";

export default function SJobs() {

    const [jobs, setJobs] = useState([]);
    const [q, setQ] = useState("");
    const [msg, setMsg] = useState("");

    // ============================================================
    // LOAD JOBS
    // ============================================================

    const load = async () => {

        try {

            setMsg("");

            const url = q
                ? `/candidate/jobs?q=${encodeURIComponent(q)}`
                : "/candidate/jobs";

            const data = await api.get(url);

            setJobs(data);

        } catch (error) {

            console.error("Failed to load jobs:", error);

            setJobs([]);

            setMsg(
                error?.message ||
                "Failed to load jobs."
            );
        }
    };


    // ============================================================
    // INITIAL LOAD
    // ============================================================

    useEffect(() => {

        load();

    }, []);


    // ============================================================
    // APPLY FOR JOB
    // ============================================================

    const apply = async (id) => {

        try {

            setMsg("");

            await api.post(
                `/candidate/jobs/${id}/apply`,
                {}
            );

            setMsg("Application submitted successfully.");

        } catch (error) {

            console.error(
                "Failed to apply for job:",
                error
            );

            setMsg(
                error?.message ||
                "Failed to submit application."
            );
        }
    };


    // ============================================================
    // SEARCH
    // ============================================================

    const searchJobs = async () => {
        await load();
    };


    return (
        <div className="student-page">

            <Header
                title="Find Jobs"
                description="Search and discover jobs matching your skills."
            />

            {/* ====================================================
                SEARCH
            ==================================================== */}

            <div className="job-search-section">

                <input
                    value={q}
                    onChange={(e) =>
                        setQ(e.target.value)
                    }
                    placeholder="Search jobs, skills or companies..."
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            searchJobs();
                        }
                    }}
                />

                <button
                    className="student-primary-btn"
                    onClick={searchJobs}
                >
                    Search
                </button>

            </div>


            {/* ====================================================
                MESSAGE
            ==================================================== */}

            {msg && (
                <p>
                    {msg}
                </p>
            )}


            {/* ====================================================
                JOB GRID
            ==================================================== */}

            <div className="student-job-grid">

                {jobs.map((j) => (

                    <div
                        className="student-job-card"
                        key={j.id}
                    >

                        <div className="job-card-top">

                            <div className="company-logo">
                                {j.company
                                    ? j.company.charAt(0).toUpperCase()
                                    : "C"}
                            </div>

                            <div>

                                <h3>
                                    {j.title}
                                </h3>

                                <p>
                                    {j.company}
                                </p>

                            </div>

                        </div>


                        {/* ====================================================
                            JOB DETAILS
                        ==================================================== */}

                        <div className="job-details">

                            <span>
                                📍 {j.location || "Location not specified"}
                            </span>

                            <span>
                                💰 {j.salary || "Salary not specified"}
                            </span>

                            <span>
                                🎯 {j.experience || "Experience not specified"}
                            </span>

                        </div>


                        {/* ====================================================
                            ACTIONS
                        ==================================================== */}

                        <div className="job-card-actions">

                            <button
                                className="student-primary-btn"
                                onClick={() =>
                                    apply(j.id)
                                }
                            >
                                Apply Now
                            </button>

                        </div>

                    </div>

                ))}

            </div>


            {/* ====================================================
                EMPTY STATE
            ==================================================== */}

            {!jobs.length && (
                <p>
                    No active jobs found.
                </p>
            )}

        </div>
    );
}

