
import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { api } from "../../../api";

export default function SResumes() {
    const [items, setItems] = useState([]);
    const [file, setFile] = useState(null);

    // Load resumes
    const load = async () => {
        try {
            const data = await api.get("/candidate/resumes");
            setItems(data);
        } catch (error) {
            console.error("Failed to load resumes:", error);
        }
    };

    // IMPORTANT:
    // Do not use useEffect(load, [])
    // because load() returns a Promise.
    useEffect(() => {
        load();
    }, []);

    // Upload resume
    const upload = async () => {
        if (!file) {
            alert("Please select a resume first.");
            return;
        }

        try {
            const f = new FormData();

            f.append("file", file);
            f.append(
                "primary",
                String(items.length === 0)
            );

            await api.upload(
                "/candidate/resumes/upload",
                f
            );

            setFile(null);

            // Clear file input visually
            const input =
                document.querySelector(
                    'input[type="file"]'
                );

            if (input) {
                input.value = "";
            }

            await load();

        } catch (error) {
            console.error(
                "Failed to upload resume:",
                error
            );

            alert("Failed to upload resume.");
        }
    };

    // Set primary resume
    const primary = async (id) => {
        try {
            await api.patch(
                `/candidate/resumes/${id}/primary`
            );

            await load();

        } catch (error) {
            console.error(
                "Failed to set primary resume:",
                error
            );
        }
    };

    // Delete resume
    const del = async (id) => {
        try {
            await api.del(
                `/candidate/resumes/${id}`
            );

            await load();

        } catch (error) {
            console.error(
                "Failed to delete resume:",
                error
            );
        }
    };

    return (
        <div className="student-page">

            <Header
                title="My Resumes"
                description="Upload, manage and select your primary resume."
            />

            {/* Upload Resume */}
            <div className="resume-upload-box">

                <div className="resume-upload-icon">
                    📄
                </div>

                <h2>Upload Resume</h2>

                <p>
                    PDF, DOC or DOCX files up to 10MB.
                </p>

                <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) =>
                        setFile(e.target.files[0])
                    }
                />

                <button
                    className="student-primary-btn"
                    onClick={upload}
                >
                    Upload
                </button>

            </div>

            {/* Resume Versions */}
            <div className="student-card">

                <div className="student-card-header">

                    <h2>Resume Versions</h2>

                    <span className="resume-count">
                        {items.length} Resumes
                    </span>

                </div>

                {items.length === 0 ? (

                    <div className="resume-empty">
                        No resumes uploaded yet.
                    </div>

                ) : (

                    items.map((r) => (

                        <div
                            className="resume-item"
                            key={r.id}
                        >

                            <div className="resume-icon">
                                📄
                            </div>

                            <div className="resume-info">

                                <strong>
                                    {r.fileName}
                                </strong>

                                <small>
                                    {r.uploadedAt
                                        ? new Date(
                                            r.uploadedAt
                                        ).toLocaleDateString()
                                        : ""}
                                </small>

                            </div>

                            {r.primaryResume ? (

                                <span className="primary-badge">
                                    Primary
                                </span>

                            ) : (

                                <button
                                    onClick={() =>
                                        primary(r.id)
                                    }
                                >
                                    Set Primary
                                </button>

                            )}

                            <a
                                href={`http://localhost:8080/api/candidate/resumes/${r.id}/download`}
                                target="_blank"
                                rel="noreferrer"
                            >
                                Download
                            </a>

                            <button
                                onClick={() =>
                                    del(r.id)
                                }
                            >
                                Delete
                            </button>

                        </div>

                    ))

                )}

            </div>

        </div>
    );
}
