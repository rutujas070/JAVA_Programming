import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { api } from "../../../api";

export default function SProfile() {
    const [p, setP] = useState(null);

    const [form, setForm] = useState({
        phone: "",
        location: "",
        preferredJobRole: "",
        summary: ""
    });

    const [skill, setSkill] = useState("");

    const [educationForm, setEducationForm] = useState({
        degreeType: "",
        branch: "",
        collegeName: "",
        startYear: "",
        endYear: ""
    });

    const [experienceForm, setExperienceForm] = useState({
        description: ""
    });

    const [certificationForm, setCertificationForm] = useState({
        title: "",
        completionYear: ""
    });

    const [projectForm, setProjectForm] = useState({
        title: "",
        summary: ""
    });

    const [showEducationForm, setShowEducationForm] = useState(false);
    const [showExperienceForm, setShowExperienceForm] = useState(false);
    const [showCertificationForm, setShowCertificationForm] = useState(false);
    const [showProjectForm, setShowProjectForm] = useState(false);

    const [msg, setMsg] = useState("");
    const [loading, setLoading] = useState(true);

    // =====================================================
    // LOAD PROFILE
    // =====================================================

    const load = async () => {
        try {
            setMsg("");

            const profile = await api.get("/candidate/profile");
            const skills = await api.get("/candidate/skills");
            const education = await api.get("/candidate/education");
            const experience = await api.get("/candidate/experience");
            const certifications = await api.get("/candidate/certifications");
            const projects = await api.get("/candidate/projects");
            const pref = await api.get("/candidate/preferences");

            setP({
                ...profile,
                skills: skills || [],
                education: education || [],
                experience: experience || [],
                certifications: certifications || [],
                projects: projects || [],
                preference: pref || {}
            });

            setForm({
                phone: profile?.phone || "",
                location: profile?.location || "",
                preferredJobRole: profile?.preferredJobRole || "",
                summary: profile?.summary || ""
            });
        } catch (error) {
            console.error("PROFILE LOAD ERROR:", error);

            setMsg(
                error?.message ||
                "Failed to load candidate profile."
            );

            setP({
                user: {},
                skills: [],
                education: [],
                experience: [],
                certifications: [],
                projects: [],
                preference: {}
            });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        load();
    }, []);

    // =====================================================
    // SAVE PROFILE
    // =====================================================

    const save = async () => {
        try {
            setMsg("");

            await api.put("/candidate/profile", form);

            await load();

            setMsg("Profile saved successfully.");
        } catch (error) {
            console.error("Failed to save profile:", error);

            setMsg(
                error?.message ||
                "Failed to save profile."
            );
        }
    };

    // =====================================================
    // SKILL
    // =====================================================

    const addSkill = async () => {
        if (!skill.trim()) {
            setMsg("Please enter a skill.");
            return;
        }

        try {
            setMsg("");

            await api.post("/candidate/skills", {
                name: skill.trim()
            });

            setSkill("");

            await load();

            setMsg("Skill added successfully.");
        } catch (error) {
            console.error("Failed to add skill:", error);

            setMsg(
                error?.message ||
                "Failed to add skill."
            );
        }
    };

    // =====================================================
    // EDUCATION
    // =====================================================

    const addEducation = async () => {
        if (
            !educationForm.degreeType.trim() ||
            !educationForm.collegeName.trim()
        ) {
            setMsg("Please enter degree type and college name.");
            return;
        }

        try {
            setMsg("");

            await api.post("/candidate/education", {
                degreeType: educationForm.degreeType,
                branch: educationForm.branch,
                collegeName: educationForm.collegeName,
                startYear: educationForm.startYear
                    ? Number(educationForm.startYear)
                    : null,
                endYear: educationForm.endYear
                    ? Number(educationForm.endYear)
                    : null
            });

            setEducationForm({
                degreeType: "",
                branch: "",
                collegeName: "",
                startYear: "",
                endYear: ""
            });

            setShowEducationForm(false);

            await load();

            setMsg("Education added successfully.");
        } catch (error) {
            console.error("Failed to add education:", error);

            setMsg(
                error?.message ||
                "Failed to add education."
            );
        }
    };

    // =====================================================
    // EXPERIENCE
    // =====================================================

    const addExperience = async () => {
        if (!experienceForm.description.trim()) {
            setMsg("Please enter your experience.");
            return;
        }

        try {
            setMsg("");

            await api.post("/candidate/experience", {
                description: experienceForm.description.trim()
            });

            setExperienceForm({
                description: ""
            });

            setShowExperienceForm(false);

            await load();

            setMsg("Experience added successfully.");
        } catch (error) {
            console.error("Failed to add experience:", error);

            setMsg(
                error?.message ||
                "Failed to add experience."
            );
        }
    };

    // =====================================================
    // CERTIFICATION
    // =====================================================

    const addCertification = async () => {
        if (!certificationForm.title.trim()) {
            setMsg("Please enter certification title.");
            return;
        }

        try {
            setMsg("");

            await api.post("/candidate/certifications", {
                title: certificationForm.title.trim(),
                completionYear: certificationForm.completionYear
                    ? Number(certificationForm.completionYear)
                    : null
            });

            setCertificationForm({
                title: "",
                completionYear: ""
            });

            setShowCertificationForm(false);

            await load();

            setMsg("Certification added successfully.");
        } catch (error) {
            console.error("Failed to add certification:", error);

            setMsg(
                error?.message ||
                "Failed to add certification."
            );
        }
    };

    // =====================================================
    // PROJECT
    // =====================================================

    const addProject = async () => {
        if (!projectForm.title.trim()) {
            setMsg("Please enter project title.");
            return;
        }

        try {
            setMsg("");

            await api.post("/candidate/projects", {
                title: projectForm.title.trim(),
                summary: projectForm.summary.trim()
            });

            setProjectForm({
                title: "",
                summary: ""
            });

            setShowProjectForm(false);

            await load();

            setMsg("Project added successfully.");
        } catch (error) {
            console.error("Failed to add project:", error);

            setMsg(
                error?.message ||
                "Failed to add project."
            );
        }
    };

    // =====================================================
    // PREFERENCES
    // =====================================================

    const savePreferences = async (jobType) => {
        try {
            setMsg("");

            await api.put("/candidate/preferences", {
                preferredJobRole: form.preferredJobRole,
                location: form.location,
                jobType
            });

            await load();

            setMsg("Preferences saved successfully.");
        } catch (error) {
            console.error("Failed to save preferences:", error);

            setMsg(
                error?.message ||
                "Failed to save preferences."
            );
        }
    };

    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {
        return (
            <div className="student-page">
                <Header
                    title="My Profile"
                    description="Loading profile..."
                />
            </div>
        );
    }

    // =====================================================
    // UI
    // =====================================================

    return (
        <div className="student-page">

            <Header
                title="My Profile"
                description="Manage your professional profile and career information."
            />

            {msg && (
                <div className="profile-message">
                    {msg}
                </div>
            )}

            {/* =====================================================
                BASIC PROFILE
            ===================================================== */}

            <div className="student-card profile-main-card">

                <div className="profile-photo-section">

                    <div className="large-profile-avatar">
                        {p.user?.name
                            ?.slice(0, 2)
                            .toUpperCase() || "ME"}
                    </div>

                    <div className="profile-user-info">
                        <h2>{p.user?.name || "Candidate"}</h2>
                        <p>{p.user?.email || ""}</p>
                    </div>

                </div>

                <div className="profile-details-grid">

                    <div className="profile-field">
                        <label>Email</label>

                        <p className="profile-readonly">
                            {p.user?.email || "Not available"}
                        </p>
                    </div>

                    <div className="profile-field">
                        <label>Phone</label>

                        <input
                            value={form.phone}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    phone: e.target.value
                                })
                            }
                            placeholder="Enter phone number"
                        />
                    </div>

                    <div className="profile-field">
                        <label>Preferred Job Role</label>

                        <input
                            value={form.preferredJobRole}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    preferredJobRole: e.target.value
                                })
                            }
                            placeholder="e.g. Software Developer"
                        />
                    </div>

                    <div className="profile-field">
                        <label>Location</label>

                        <input
                            value={form.location}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    location: e.target.value
                                })
                            }
                            placeholder="e.g. Pune, Maharashtra"
                        />
                    </div>

                </div>

                <div className="profile-summary-field">

                    <label>Professional Summary</label>

                    <textarea
                        value={form.summary}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                summary: e.target.value
                            })
                        }
                        placeholder="Write a short professional summary..."
                    />

                </div>

                <div className="profile-main-actions">
                    <button
                        className="student-primary-btn"
                        onClick={save}
                    >
                        Save Profile
                    </button>
                </div>

            </div>

            {/* =====================================================
                SKILLS
            ===================================================== */}

            <div className="student-card profile-section-card">

                <div className="profile-section-header">

                    <div>
                        <h2>Skills</h2>
                        <p>Technical and professional skills.</p>
                    </div>

                </div>

                {p.skills?.length > 0 && (
                    <div className="skill-list profile-data-area">
                        {p.skills.map((s) => (
                            <span key={s.id}>
                                {s.name}
                            </span>
                        ))}
                    </div>
                )}

                <div className="add-inline-form">

                    <input
                        value={skill}
                        onChange={(e) =>
                            setSkill(e.target.value)
                        }
                        placeholder="Enter skill name"
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                addSkill();
                            }
                        }}
                    />

                    <button
                        className="student-primary-btn"
                        onClick={addSkill}
                    >
                        + Add Skill
                    </button>

                </div>

            </div>

            {/* =====================================================
                EDUCATION
            ===================================================== */}

            <div className="student-card profile-section-card">

                <div className="profile-section-header">

                    <div>
                        <h2>Education</h2>
                        <p>Your academic qualifications.</p>
                    </div>

                    <button
                        className="student-outline-btn"
                        onClick={() =>
                            setShowEducationForm(!showEducationForm)
                        }
                    >
                        {showEducationForm
                            ? "Cancel"
                            : "+ Add Education"}
                    </button>

                </div>

                {showEducationForm && (
                    <div className="profile-add-form">

                        <div className="profile-form-grid">

                            <div className="profile-form-field">
                                <label>Degree Type</label>

                                <select
                                    value={educationForm.degreeType}
                                    onChange={(e) =>
                                        setEducationForm({
                                            ...educationForm,
                                            degreeType: e.target.value
                                        })
                                    }
                                >
                                    <option value="">
                                        Select Degree
                                    </option>
                                    <option value="BE">BE</option>
                                    <option value="BTECH">B.Tech</option>
                                    <option value="BSC">B.Sc</option>
                                    <option value="BCA">BCA</option>
                                    <option value="ME">ME</option>
                                    <option value="MTECH">M.Tech</option>
                                    <option value="MSC">M.Sc</option>
                                    <option value="MCA">MCA</option>
                                </select>
                            </div>

                            <div className="profile-form-field">
                                <label>Branch</label>

                                <input
                                    value={educationForm.branch}
                                    onChange={(e) =>
                                        setEducationForm({
                                            ...educationForm,
                                            branch: e.target.value
                                        })
                                    }
                                    placeholder="Computer Engineering"
                                />
                            </div>

                            <div className="profile-form-field profile-form-full">
                                <label>College / University</label>

                                <input
                                    value={educationForm.collegeName}
                                    onChange={(e) =>
                                        setEducationForm({
                                            ...educationForm,
                                            collegeName: e.target.value
                                        })
                                    }
                                    placeholder="College or University name"
                                />
                            </div>

                            <div className="profile-form-field">
                                <label>Start Year</label>

                                <input
                                    type="number"
                                    value={educationForm.startYear}
                                    onChange={(e) =>
                                        setEducationForm({
                                            ...educationForm,
                                            startYear: e.target.value
                                        })
                                    }
                                    placeholder="2022"
                                />
                            </div>

                            <div className="profile-form-field">
                                <label>End Year</label>

                                <input
                                    type="number"
                                    value={educationForm.endYear}
                                    onChange={(e) =>
                                        setEducationForm({
                                            ...educationForm,
                                            endYear: e.target.value
                                        })
                                    }
                                    placeholder="2026"
                                />
                            </div>

                        </div>

                        <div className="profile-form-actions">
                            <button
                                className="student-primary-btn"
                                onClick={addEducation}
                            >
                                Save Education
                            </button>
                        </div>

                    </div>
                )}

                {p.education?.length > 0 && (
                    <div className="profile-record-list">

                        {p.education.map((e) => (
                            <div
                                className="timeline-item"
                                key={e.id}
                            >
                                <div className="timeline-dot"></div>

                                <div className="timeline-content">

                                    <h3>
                                        {e.degreeType}
                                        {e.branch &&
                                            ` - ${e.branch}`}
                                    </h3>

                                    <p>
                                        {e.collegeName}
                                    </p>

                                    <small>
                                        {e.startYear || "-"}{" "}
                                        -{" "}
                                        {e.endYear || "Present"}
                                    </small>

                                </div>

                            </div>
                        ))}

                    </div>
                )}

            </div>

            {/* =====================================================
                EXPERIENCE
            ===================================================== */}

            <div className="student-card profile-section-card">

                <div className="profile-section-header">

                    <div>
                        <h2>Experience</h2>
                        <p>Professional experience and internships.</p>
                    </div>

                    <button
                        className="student-outline-btn"
                        onClick={() =>
                            setShowExperienceForm(!showExperienceForm)
                        }
                    >
                        {showExperienceForm
                            ? "Cancel"
                            : "+ Add Experience"}
                    </button>

                </div>

                {showExperienceForm && (
                    <div className="profile-add-form">

                        <div className="profile-form-field">

                            <label>Experience Description</label>

                            <textarea
                                value={experienceForm.description}
                                onChange={(e) =>
                                    setExperienceForm({
                                        description: e.target.value
                                    })
                                }
                                placeholder="Describe your role, responsibilities, internship or professional experience..."
                                rows="5"
                            />

                        </div>

                        <div className="profile-form-actions">

                            <button
                                className="student-primary-btn"
                                onClick={addExperience}
                            >
                                Save Experience
                            </button>

                        </div>

                    </div>
                )}

                {p.experience?.length > 0 && (
                    <div className="profile-record-list">

                        {p.experience.map((e) => (
                            <div
                                className="experience-record"
                                key={e.id}
                            >
                                <div className="experience-icon">
                                    💼
                                </div>

                                <div className="experience-content">
                                    <p>{e.description}</p>
                                </div>
                            </div>
                        ))}

                    </div>
                )}

            </div>

            {/* =====================================================
                CERTIFICATIONS
            ===================================================== */}

            <div className="student-card profile-section-card">

                <div className="profile-section-header">

                    <div>
                        <h2>Certifications</h2>
                        <p>Professional certifications and achievements.</p>
                    </div>

                    <button
                        className="student-outline-btn"
                        onClick={() =>
                            setShowCertificationForm(
                                !showCertificationForm
                            )
                        }
                    >
                        {showCertificationForm
                            ? "Cancel"
                            : "+ Add Certification"}
                    </button>

                </div>

                {showCertificationForm && (
                    <div className="profile-add-form">

                        <div className="profile-form-grid">

                            <div className="profile-form-field profile-form-full">

                                <label>Certification Title</label>

                                <input
                                    value={certificationForm.title}
                                    onChange={(e) =>
                                        setCertificationForm({
                                            ...certificationForm,
                                            title: e.target.value
                                        })
                                    }
                                    placeholder="Java Programming Certification"
                                />

                            </div>

                            <div className="profile-form-field">

                                <label>Completion Year</label>

                                <input
                                    type="number"
                                    value={
                                        certificationForm.completionYear
                                    }
                                    onChange={(e) =>
                                        setCertificationForm({
                                            ...certificationForm,
                                            completionYear: e.target.value
                                        })
                                    }
                                    placeholder="2026"
                                />

                            </div>

                        </div>

                        <div className="profile-form-actions">

                            <button
                                className="student-primary-btn"
                                onClick={addCertification}
                            >
                                Save Certification
                            </button>

                        </div>

                    </div>
                )}

                {p.certifications?.length > 0 && (
                    <div className="profile-record-list">

                        {p.certifications.map((c) => (
                            <div
                                className="certification-item"
                                key={c.id}
                            >

                                <div className="certification-icon">
                                    ✓
                                </div>

                                <div className="certification-content">

                                    <strong>
                                        {c.title}
                                    </strong>

                                    {c.completionYear && (
                                        <span>
                                            Completed in{" "}
                                            {c.completionYear}
                                        </span>
                                    )}

                                </div>

                            </div>
                        ))}

                    </div>
                )}

            </div>

            {/* =====================================================
                PROJECTS
            ===================================================== */}

            <div className="student-card profile-section-card">

                <div className="profile-section-header">

                    <div>
                        <h2>Projects</h2>
                        <p>Academic, personal and professional projects.</p>
                    </div>

                    <button
                        className="student-outline-btn"
                        onClick={() =>
                            setShowProjectForm(!showProjectForm)
                        }
                    >
                        {showProjectForm
                            ? "Cancel"
                            : "+ Add Project"}
                    </button>

                </div>

                {showProjectForm && (
                    <div className="profile-add-form">

                        <div className="profile-form-grid">

                            <div className="profile-form-field profile-form-full">

                                <label>Project Title</label>

                                <input
                                    value={projectForm.title}
                                    onChange={(e) =>
                                        setProjectForm({
                                            ...projectForm,
                                            title: e.target.value
                                        })
                                    }
                                    placeholder="Job Portal"
                                />

                            </div>

                            <div className="profile-form-field profile-form-full">

                                <label>Project Summary</label>

                                <textarea
                                    value={projectForm.summary}
                                    onChange={(e) =>
                                        setProjectForm({
                                            ...projectForm,
                                            summary: e.target.value
                                        })
                                    }
                                    placeholder="Briefly describe your project..."
                                    rows="4"
                                />

                            </div>

                        </div>

                        <div className="profile-form-actions">

                            <button
                                className="student-primary-btn"
                                onClick={addProject}
                            >
                                Save Project
                            </button>

                        </div>

                    </div>
                )}

                {p.projects?.length > 0 && (
                    <div className="profile-record-list">

                        {p.projects.map((x) => (
                            <div
                                className="project-item"
                                key={x.id}
                            >

                                <div className="project-number">
                                    #
                                </div>

                                <div className="project-content">

                                    <h3>{x.title}</h3>

                                    {x.summary && (
                                        <p>{x.summary}</p>
                                    )}

                                </div>

                            </div>
                        ))}

                    </div>
                )}

            </div>

            {/* =====================================================
                JOB PREFERENCES
            ===================================================== */}

            <div className="student-card profile-section-card">

                <div className="profile-section-header">

                    <div>
                        <h2>Job Preferences</h2>
                        <p>
                            Set your preferred job role, location and job type.
                        </p>
                    </div>

                </div>

                <div className="profile-details-grid">

                    <div className="profile-field">

                        <label>Preferred Job Role</label>

                        <input
                            value={form.preferredJobRole}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    preferredJobRole: e.target.value
                                })
                            }
                        />

                    </div>

                    <div className="profile-field">

                        <label>Preferred Location</label>

                        <input
                            value={form.location}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    location: e.target.value
                                })
                            }
                        />

                    </div>

                    <div className="profile-field">

                        <label>Job Type</label>

                        <select
                            value={
                                p.preference?.jobType ||
                                "FULL_TIME"
                            }
                            onChange={(e) =>
                                savePreferences(
                                    e.target.value
                                )
                            }
                        >
                            <option value="FULL_TIME">
                                Full Time
                            </option>

                            <option value="PART_TIME">
                                Part Time
                            </option>

                            <option value="INTERNSHIP">
                                Internship
                            </option>

                            <option value="CONTRACT">
                                Contract
                            </option>

                            <option value="REMOTE">
                                Remote
                            </option>
                        </select>

                    </div>

                </div>

                <div className="profile-form-actions">

                    <button
                        className="student-primary-btn"
                        onClick={() =>
                            savePreferences(
                                p.preference?.jobType ||
                                "FULL_TIME"
                            )
                        }
                    >
                        Save Preferences
                    </button>

                </div>

            </div>

        </div>
    );
}