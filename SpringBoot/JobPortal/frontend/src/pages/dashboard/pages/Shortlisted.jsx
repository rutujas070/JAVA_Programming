import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import DashboardHeader from "../components/DashboardHeader";
import { api } from "../../../api";

/* =========================================================
   CANDIDATE PROFILE MODAL
   Rendered directly into document.body so it is not affected
   by dashboard sidebar, overflow, transform, or positioning.
   ========================================================= */

function ProfileModal({ profile, onClose }) {
    if (!profile) return null;

    return createPortal(
        <div
            className="profile-modal-overlay"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) {
                    onClose();
                }
            }}
        >
            <div className="profile-modal">

                {/* HEADER */}
                <div className="profile-modal-header">

                    <div className="profile-modal-title">

                        <div className="profile-avatar-large">
                            {(
                                profile.name ||
                                profile.candidate?.name ||
                                "CA"
                            )
                                .slice(0, 2)
                                .toUpperCase()}
                        </div>

                        <div>
                            <h2>
                                {profile.name ||
                                    profile.candidate?.name ||
                                    "Candidate Profile"}
                            </h2>

                            <p>
                                {profile.email ||
                                    profile.candidate?.email ||
                                    "No email available"}
                            </p>
                        </div>

                    </div>

                    <button
                        type="button"
                        className="modal-close"
                        onClick={onClose}
                    >
                        ×
                    </button>

                </div>

                {/* BODY */}
                <div className="profile-modal-body">

                    {/* BASIC INFORMATION */}
                    <section className="profile-view-section">

                        <h3>Basic Information</h3>

                        <div className="profile-view-grid">

                            <div>
                                <label>Name</label>
                                <p>
                                    {profile.name ||
                                        profile.candidate?.name ||
                                        "-"}
                                </p>
                            </div>

                            <div>
                                <label>Email</label>
                                <p>
                                    {profile.email ||
                                        profile.candidate?.email ||
                                        "-"}
                                </p>
                            </div>

                            <div>
                                <label>Phone</label>
                                <p>
                                    {profile.phone || "-"}
                                </p>
                            </div>

                            <div>
                                <label>Location</label>
                                <p>
                                    {profile.location || "-"}
                                </p>
                            </div>

                            <div>
                                <label>Preferred Job</label>
                                <p>
                                    {profile.preferredJobRole || "-"}
                                </p>
                            </div>

                        </div>

                    </section>


                    {/* ABOUT CANDIDATE */}
                    {profile.summary && (
                        <section className="profile-view-section">

                            <h3>About Candidate</h3>

                            <p className="profile-summary">
                                {profile.summary}
                            </p>

                        </section>
                    )}


                    {/* SKILLS */}
                    <section className="profile-view-section">

                        <h3>Skills</h3>

                        <div className="profile-tags">

                            {(profile.skills || []).map(
                                (skill, index) => (
                                    <span
                                        className="profile-tag"
                                        key={
                                            skill.id ||
                                            index
                                        }
                                    >
                                        {skill.name ||
                                            skill.skillName ||
                                            "-"}
                                    </span>
                                )
                            )}

                            {!profile.skills?.length && (
                                <p className="profile-empty">
                                    No skills added.
                                </p>
                            )}

                        </div>

                    </section>


                    {/* EDUCATION */}
                    <section className="profile-view-section">

                        <h3>Education</h3>

                        {(profile.educations || []).map(
                            (education, index) => (
                                <div
                                    className="profile-detail-item"
                                    key={
                                        education.id ||
                                        index
                                    }
                                >

                                    <strong>
                                        {education.degreeType ||
                                            "-"}
                                    </strong>

                                    {education.branch && (
                                        <p>
                                            {education.branch}
                                        </p>
                                    )}

                                    {education.collegeName && (
                                        <p>
                                            {education.collegeName}
                                        </p>
                                    )}

                                    {(education.startYear ||
                                        education.endYear) && (
                                        <small>
                                            {education.startYear ||
                                                ""}{" "}
                                            -{" "}
                                            {education.endYear ||
                                                ""}
                                        </small>
                                    )}

                                </div>
                            )
                        )}

                        {!profile.educations?.length && (
                            <p className="profile-empty">
                                No education details added.
                            </p>
                        )}

                    </section>


                    {/* EXPERIENCE */}
                    <section className="profile-view-section">

                        <h3>Experience</h3>

                        {(profile.experiences || []).map(
                            (experience, index) => (
                                <div
                                    className="profile-detail-item"
                                    key={
                                        experience.id ||
                                        index
                                    }
                                >
                                    <p>
                                        {experience.description ||
                                            "-"}
                                    </p>
                                </div>
                            )
                        )}

                        {!profile.experiences?.length && (
                            <p className="profile-empty">
                                No experience details added.
                            </p>
                        )}

                    </section>


                    {/* CERTIFICATIONS */}
                    <section className="profile-view-section">

                        <h3>Certifications</h3>

                        {(profile.certifications || []).map(
                            (certification, index) => (
                                <div
                                    className="profile-detail-item"
                                    key={
                                        certification.id ||
                                        index
                                    }
                                >

                                    <strong>
                                        {certification.title ||
                                            "-"}
                                    </strong>

                                    <p>
                                        Completed:{" "}
                                        {certification.completionYear ||
                                            "-"}
                                    </p>

                                </div>
                            )
                        )}

                        {!profile.certifications?.length && (
                            <p className="profile-empty">
                                No certifications added.
                            </p>
                        )}

                    </section>


                    {/* PROJECTS */}
                    <section className="profile-view-section">

                        <h3>Projects</h3>

                        {(profile.projects || []).map(
                            (project, index) => (
                                <div
                                    className="profile-detail-item"
                                    key={
                                        project.id ||
                                        index
                                    }
                                >

                                    <strong>
                                        {project.title ||
                                            "-"}
                                    </strong>

                                    <p>
                                        {project.summary ||
                                            "-"}
                                    </p>

                                </div>
                            )
                        )}

                        {!profile.projects?.length && (
                            <p className="profile-empty">
                                No projects added.
                            </p>
                        )}

                    </section>

                </div>

            </div>
        </div>,

        document.body
    );
}


/* =========================================================
   SCHEDULE INTERVIEW MODAL
   ========================================================= */

function ScheduleModal({
    application,
    form,
    saving,
    onChange,
    onSubmit,
    onClose,
}) {
    if (!application) return null;

    return createPortal(
        <div
            className="profile-modal-overlay"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget && !saving) {
                    onClose();
                }
            }}
        >
            <div className="schedule-modal">

                {/* HEADER */}
                <div className="profile-modal-header">

                    <div className="profile-modal-title">

                        <div className="profile-avatar-large">
                            {(application.candidate?.name ||
                                "CA")
                                .slice(0, 2)
                                .toUpperCase()}
                        </div>

                        <div>
                            <h2>
                                Schedule Interview
                            </h2>

                            <p>
                                {application.candidate?.name ||
                                    "Candidate"}
                                {" • "}
                                {application.job?.title ||
                                    "Job"}
                            </p>
                        </div>

                    </div>

                    <button
                        type="button"
                        className="modal-close"
                        onClick={onClose}
                        disabled={saving}
                    >
                        ×
                    </button>

                </div>


                {/* FORM */}
                <form
                    className="schedule-form"
                    onSubmit={onSubmit}
                >

                    <div className="schedule-form-grid">

                        {/* DATE */}
                        <div className="form-field">

                            <label>
                                Interview Date
                            </label>

                            <input
                                type="date"
                                name="date"
                                value={form.date}
                                onChange={onChange}
                                required
                            />

                        </div>


                        {/* TIME */}
                        <div className="form-field">

                            <label>
                                Interview Time
                            </label>

                            <input
                                type="time"
                                name="time"
                                value={form.time}
                                onChange={onChange}
                                required
                            />

                        </div>


                        {/* TYPE */}
                        <div className="form-field">

                            <label>
                                Interview Type
                            </label>

                            <select
                                name="type"
                                value={form.type}
                                onChange={onChange}
                            >
                                <option value="ONLINE">
                                    Online
                                </option>

                                <option value="OFFLINE">
                                    Offline
                                </option>
                            </select>

                        </div>


                        {/* ONLINE LINK */}
                        {form.type === "ONLINE" && (
                            <div className="form-field">

                                <label>
                                    Meeting Link
                                </label>

                                <input
                                    type="url"
                                    name="meetingLink"
                                    placeholder="https://meet.google.com/..."
                                    value={
                                        form.meetingLink
                                    }
                                    onChange={onChange}
                                />

                            </div>
                        )}


                        {/* OFFLINE LOCATION */}
                        {form.type === "OFFLINE" && (
                            <div className="form-field">

                                <label>
                                    Interview Location
                                </label>

                                <input
                                    type="text"
                                    name="location"
                                    placeholder="Office / Interview location"
                                    value={
                                        form.location
                                    }
                                    onChange={onChange}
                                />

                            </div>
                        )}


                        {/* NOTES */}
                        <div className="form-field form-field-full">

                            <label>
                                Notes
                            </label>

                            <textarea
                                name="notes"
                                rows="4"
                                placeholder="Interview instructions or notes..."
                                value={form.notes}
                                onChange={onChange}
                            />

                        </div>

                    </div>


                    {/* ACTIONS */}
                    <div className="schedule-actions">

                        <button
                            type="button"
                            className="small-btn"
                            onClick={onClose}
                            disabled={saving}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="small-btn success"
                            disabled={saving}
                        >
                            {saving
                                ? "Scheduling..."
                                : "Schedule Interview"}
                        </button>

                    </div>

                </form>

            </div>
        </div>,

        document.body
    );
}


/* =========================================================
   MAIN COMPONENT
   ========================================================= */

export default function RShortlisted() {

    const [items, setItems] = useState([]);

    const [loading, setLoading] = useState(true);

    const [msg, setMsg] = useState("");


    /* PROFILE */
    const [profile, setProfile] = useState(null);

    const [profileLoading, setProfileLoading] =
        useState(false);


    /* SCHEDULE */
    const [showSchedule, setShowSchedule] =
        useState(false);

    const [selectedApplication, setSelectedApplication] =
        useState(null);

    const [savingInterview, setSavingInterview] =
        useState(false);


    /* INTERVIEW FORM */
    const [interviewForm, setInterviewForm] =
        useState({
            date: "",
            time: "",
            type: "ONLINE",
            meetingLink: "",
            location: "",
            notes: "",
        });


    /* =====================================================
       LOAD SHORTLISTED CANDIDATES
       ===================================================== */

    const load = async () => {

        try {

            setLoading(true);
            setMsg("");

            const data =
                await api.get(
                    "/recruiter/shortlisted"
                );

            setItems(
                Array.isArray(data)
                    ? data
                    : []
            );

        } catch (e) {

            console.error(
                "Failed to load shortlisted candidates:",
                e
            );

            setItems([]);

            setMsg(
                e?.message ||
                    "Failed to load shortlisted candidates."
            );

        } finally {

            setLoading(false);

        }
    };


    useEffect(() => {
        load();
    }, []);


    /* =====================================================
       VIEW PROFILE
       ===================================================== */

    const viewProfile = async (applicationId) => {

        try {

            setProfileLoading(true);
            setProfile(null);
            setMsg("");

            const data =
                await api.get(
                    `/recruiter/applicants/${applicationId}/profile`
                );

            setProfile(data);

        } catch (e) {

            console.error(
                "Failed to load candidate profile:",
                e
            );

            setMsg(
                e?.message ||
                    "Failed to load candidate profile."
            );

        } finally {

            setProfileLoading(false);

        }
    };


    /* =====================================================
       CLOSE PROFILE
       ===================================================== */

    const closeProfile = () => {
        setProfile(null);
    };


    /* =====================================================
       OPEN SCHEDULE MODAL
       ===================================================== */

    const openSchedule = (application) => {

        setSelectedApplication(application);

        setInterviewForm({
            date: "",
            time: "",
            type: "ONLINE",
            meetingLink: "",
            location: "",
            notes: "",
        });

        setShowSchedule(true);

        setMsg("");
    };


    /* =====================================================
       CLOSE SCHEDULE
       ===================================================== */

    const closeSchedule = () => {

        if (savingInterview) {
            return;
        }

        setShowSchedule(false);

        setSelectedApplication(null);
    };


    /* =====================================================
       INTERVIEW FORM CHANGE
       ===================================================== */

    const handleInterviewChange = (e) => {

        const {
            name,
            value,
        } = e.target;

        setInterviewForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };


    /* =====================================================
       SCHEDULE INTERVIEW
       ===================================================== */

    const scheduleInterview = async (e) => {

        e.preventDefault();

        if (!selectedApplication) {
            return;
        }

        if (
            !interviewForm.date ||
            !interviewForm.time
        ) {

            setMsg(
                "Please select interview date and time."
            );

            return;
        }


        try {

            setSavingInterview(true);

            setMsg("");


            const payload = {

                applicationId:
                    selectedApplication.id,

                candidateId:
                    selectedApplication
                        .candidate?.id,

                jobId:
                    selectedApplication
                        .job?.id,

                date:
                    interviewForm.date,

                time:
                    interviewForm.time,

                type:
                    interviewForm.type,

                meetingLink:
                    interviewForm.type ===
                    "ONLINE"
                        ? interviewForm.meetingLink
                        : null,

                location:
                    interviewForm.type ===
                    "OFFLINE"
                        ? interviewForm.location
                        : null,

                notes:
                    interviewForm.notes,
            };


            await api.post(
                "/recruiter/interviews",
                payload
            );


            setShowSchedule(false);

            setSelectedApplication(null);


            setMsg(
                "Interview scheduled successfully. It is now available in Interviews."
            );


        } catch (e) {

            console.error(
                "Failed to schedule interview:",
                e
            );

            setMsg(
                e?.message ||
                    "Failed to schedule interview."
            );

        } finally {

            setSavingInterview(false);

        }
    };


    /* =====================================================
       RENDER
       ===================================================== */

    return (
        <>

            <DashboardHeader
                title="Shortlisted Candidates"
                description="Candidates selected for the next stage."
            />


            <div className="dashboard-card">

                {/* MESSAGE */}
                {msg && (
                    <div className="dashboard-message">
                        {msg}
                    </div>
                )}


                {/* LOADING */}
                {loading ? (

                    <div className="empty-state">
                        Loading shortlisted candidates...
                    </div>

                ) : (

                    <div className="applicant-list">

                        {items.map((a) => (

                            <div
                                className="applicant-item"
                                key={a.id}
                            >

                                {/* AVATAR */}
                                <div className="applicant-avatar">
                                    {a.candidate?.name
                                        ?.slice(0, 2)
                                        .toUpperCase() ||
                                        "CA"}
                                </div>


                                {/* INFORMATION */}
                                <div className="applicant-info">

                                    <h3>
                                        {a.candidate?.name ||
                                            "Candidate"}
                                    </h3>

                                    <p>
                                        {a.job?.title ||
                                            "Job"}
                                        {" • "}
                                        {a.candidate?.email ||
                                            "No email"}
                                    </p>

                                </div>


                                {/* STATUS */}
                                <span className="status-badge status-shortlisted">
                                    Shortlisted
                                </span>


                                {/* ACTIONS */}
                                <div className="applicant-actions">

                                    <button
                                        type="button"
                                        className="small-btn profile-btn"
                                        onClick={() =>
                                            viewProfile(
                                                a.id
                                            )
                                        }
                                    >
                                        View Profile
                                    </button>


                                    <button
                                        type="button"
                                        className="small-btn success"
                                        onClick={() =>
                                            openSchedule(a)
                                        }
                                    >
                                        Schedule Interview
                                    </button>

                                </div>

                            </div>

                        ))}


                        {!items.length && (
                            <p className="empty-state">
                                No shortlisted candidates.
                            </p>
                        )}

                    </div>

                )}

            </div>


            {/* =================================================
                PROFILE LOADING
            ================================================= */}

            {profileLoading &&
                createPortal(
                    <div className="profile-modal-overlay">

                        <div className="profile-loading-modal">

                            <div className="profile-spinner"></div>

                            <p>
                                Loading candidate profile...
                            </p>

                        </div>

                    </div>,
                    document.body
                )}


            {/* =================================================
                PROFILE MODAL
            ================================================= */}

            <ProfileModal
                profile={profile}
                onClose={closeProfile}
            />


            {/* =================================================
                SCHEDULE MODAL
            ================================================= */}

            {showSchedule && (
                <ScheduleModal
                    application={
                        selectedApplication
                    }
                    form={interviewForm}
                    saving={savingInterview}
                    onChange={
                        handleInterviewChange
                    }
                    onSubmit={
                        scheduleInterview
                    }
                    onClose={
                        closeSchedule
                    }
                />
            )}

        </>
    );
}