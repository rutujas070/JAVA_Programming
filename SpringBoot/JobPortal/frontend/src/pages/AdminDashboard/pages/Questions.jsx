
import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { api } from "../../../api";

export default function Questions() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    const [q, setQ] = useState({
        category: "Java",
        topic: "",
        difficulty: "Beginner",
        questionText: "",
        answer: "",
        marks: 10
    });

    const load = async () => {
        try {
            setLoading(true);
            setMessage("");

            const data = await api.get("/admin/questions");

            console.log("Questions API response:", data);

            setItems(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error("Failed to load questions:", error);

            setItems([]);
            setMessage(
                error?.message || "Failed to load questions."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        load();
    }, []);

    const add = async (e) => {
        e.preventDefault();

        try {
            setMessage("");

            await api.post("/admin/questions", q);

            setQ({
                ...q,
                questionText: "",
                answer: ""
            });

            await load();
        } catch (error) {
            console.error("Failed to add question:", error);

            setMessage(
                error?.message || "Failed to add question."
            );
        }
    };

    const del = async (id) => {
        const confirmed = window.confirm(
            "Delete this question?"
        );

        if (!confirmed) {
            return;
        }

        try {
            setMessage("");

            await api.del(`/admin/questions/${id}`);

            await load();
        } catch (error) {
            console.error("Failed to delete question:", error);

            setMessage(
                error?.message || "Failed to delete question."
            );
        }
    };

    return (
        <div className="admin-page">

            <Header
                title="Question Management"
                description="Create and manage interview questions."
            />

            {message && (
                <div className="admin-error-message">
                    {message}
                </div>
            )}

            {/* Add Question */}
            <div className="admin-card">

                <form onSubmit={add}>

                    <div className="admin-form-grid">

                        <div className="admin-form-group">
                            <label>Category</label>

                            <select
                                value={q.category}
                                onChange={(e) =>
                                    setQ({
                                        ...q,
                                        category: e.target.value
                                    })
                                }
                            >
                                <option value="Java">
                                    Java
                                </option>

                                <option value="DSA">
                                    DSA
                                </option>

                                <option value="DBMS">
                                    DBMS
                                </option>

                                <option value="Operating Systems">
                                    Operating Systems
                                </option>

                                <option value="Computer Networks">
                                    Computer Networks
                                </option>

                                <option value="Web Development">
                                    Web Development
                                </option>

                                <option value="Flutter">
                                    Flutter
                                </option>
                            </select>
                        </div>

                        <div className="admin-form-group">
                            <label>Topic</label>

                            <input
                                type="text"
                                placeholder="e.g. OOP, Arrays, SQL"
                                value={q.topic}
                                onChange={(e) =>
                                    setQ({
                                        ...q,
                                        topic: e.target.value
                                    })
                                }
                            />
                        </div>

                        <div className="admin-form-group">
                            <label>Difficulty</label>

                            <select
                                value={q.difficulty}
                                onChange={(e) =>
                                    setQ({
                                        ...q,
                                        difficulty: e.target.value
                                    })
                                }
                            >
                                <option value="Beginner">
                                    Beginner
                                </option>

                                <option value="Intermediate">
                                    Intermediate
                                </option>

                                <option value="Advanced">
                                    Advanced
                                </option>
                            </select>
                        </div>

                        <div className="admin-form-group">
                            <label>Marks</label>

                            <input
                                type="number"
                                min="1"
                                value={q.marks}
                                onChange={(e) =>
                                    setQ({
                                        ...q,
                                        marks: Number(e.target.value)
                                    })
                                }
                            />
                        </div>

                        <div className="admin-form-group admin-form-full">
                            <label>Question</label>

                            <textarea
                                placeholder="Enter interview question"
                                value={q.questionText}
                                onChange={(e) =>
                                    setQ({
                                        ...q,
                                        questionText: e.target.value
                                    })
                                }
                                required
                                rows="4"
                            />
                        </div>

                        <div className="admin-form-group admin-form-full">
                            <label>Answer</label>

                            <textarea
                                placeholder="Enter correct answer"
                                value={q.answer}
                                onChange={(e) =>
                                    setQ({
                                        ...q,
                                        answer: e.target.value
                                    })
                                }
                                rows="4"
                            />
                        </div>

                    </div>

                    <button
                        type="submit"
                        className="admin-primary-btn"
                    >
                        Add Question
                    </button>

                </form>

            </div>

            {/* Questions Table */}
            <div className="admin-table-card">

                <div className="admin-table-wrapper">

                    <table className="admin-table">

                        <thead>
                            <tr>
                                <th>Question</th>
                                <th>Category</th>
                                <th>Topic</th>
                                <th>Difficulty</th>
                                <th>Marks</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>

                            {loading ? (
                                <tr>
                                    <td
                                        colSpan="6"
                                        style={{
                                            textAlign: "center",
                                            padding: "30px"
                                        }}
                                    >
                                        Loading questions...
                                    </td>
                                </tr>
                            ) : items.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan="6"
                                        style={{
                                            textAlign: "center",
                                            padding: "30px"
                                        }}
                                    >
                                        No questions found.
                                    </td>
                                </tr>
                            ) : (
                                items.map((x) => (
                                    <tr key={x.id}>

                                        <td>
                                            {x.questionText || "-"}
                                        </td>

                                        <td>
                                            {x.category || "-"}
                                        </td>

                                        <td>
                                            {x.topic || "-"}
                                        </td>

                                        <td>
                                            {x.difficulty || "-"}
                                        </td>

                                        <td>
                                            {x.marks ?? "-"}
                                        </td>

                                        <td>
                                            <div className="admin-action-buttons">

                                                <button
                                                    type="button"
                                                    className="delete"
                                                    onClick={() =>
                                                        del(x.id)
                                                    }
                                                >
                                                    Delete
                                                </button>

                                            </div>
                                        </td>

                                    </tr>
                                ))
                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}

