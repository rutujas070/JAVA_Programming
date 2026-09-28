
import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { api } from "../../../api";

export default function SQuestionBank() {

    const [questions, setQuestions] = useState([]);
    const [category, setCategory] = useState("Programming");
    const [level, setLevel] = useState("Beginner");
    const [answers, setAnswers] = useState({});
    const [score, setScore] = useState(null);
    const [msg, setMsg] = useState("");

    // ============================================================
    // LOAD QUESTIONS
    // ============================================================

    const load = async () => {

        try {

            setMsg("");

            const url =
                `/candidate/question-bank?category=${encodeURIComponent(category)}&difficulty=${encodeURIComponent(level)}`;

            const data = await api.get(url);

            setQuestions(data);

            // Reset previous answers when questions change
            setAnswers({});

            // Reset previous score
            setScore(null);

        } catch (error) {

            console.error(
                "Failed to load questions:",
                error
            );

            setQuestions([]);
            setAnswers({});
            setScore(null);

            setMsg(
                error?.message ||
                "Failed to load questions."
            );
        }
    };


    // ============================================================
    // LOAD WHEN CATEGORY OR LEVEL CHANGES
    // ============================================================

    useEffect(() => {

        load();

    }, [category, level]);


    // ============================================================
    // ANSWER CHANGE
    // ============================================================

    const handleAnswerChange = (questionId, value) => {

        setAnswers((previous) => ({
            ...previous,
            [questionId]: value
        }));
    };


    // ============================================================
    // SUBMIT TEST
    // ============================================================

    const submit = async () => {

        if (questions.length === 0) {

            setMsg(
                "There are no questions available for this selection."
            );

            return;
        }

        let calculatedScore = 0;

        let totalMarks = 0;

        questions.forEach((question) => {

            const marks = question.marks || 10;

            totalMarks += marks;

            const userAnswer =
                answers[question.id]
                    ?.trim()
                    .toLowerCase();

            const correctAnswer =
                question.answer
                    ?.trim()
                    .toLowerCase();

            if (
                userAnswer &&
                correctAnswer &&
                userAnswer === correctAnswer
            ) {
                calculatedScore += marks;
            }
        });


        setScore(calculatedScore);


        // ========================================================
        // SAVE TEST RESULT
        // ========================================================

        try {

            await api.post(
                "/candidate/tests",
                {
                    category: category,
                    level: level,
                    score: calculatedScore,
                    totalMarks: totalMarks,
                    durationMinutes: 15
                }
            );

            setMsg(
                "Test submitted successfully."
            );

        } catch (error) {

            console.error(
                "Failed to save test result:",
                error
            );

            setMsg(
                error?.message ||
                "Score calculated, but failed to save test result."
            );
        }
    };


    return (
        <div className="student-page">

            <Header
                title="Question Bank"
                description="Practice interview and technical questions."
            />


            {/* ====================================================
                FILTERS
            ==================================================== */}

            <div className="question-filter-card">

                <div>

                    <label>
                        Category
                    </label>

                    <select
                        value={category}
                        onChange={(e) =>
                            setCategory(e.target.value)
                        }
                    >

                        <option>
                            Programming
                        </option>

                        <option>
                            Java
                        </option>

                        <option>
                            Spring Boot
                        </option>

                        <option>
                            React
                        </option>

                        <option>
                            Database
                        </option>

                    </select>

                </div>


                <div>

                    <label>
                        Level
                    </label>

                    <select
                        value={level}
                        onChange={(e) =>
                            setLevel(e.target.value)
                        }
                    >

                        <option>
                            Beginner
                        </option>

                        <option>
                            Intermediate
                        </option>

                        <option>
                            Advanced
                        </option>

                    </select>

                </div>


                <button
                    className="student-primary-btn"
                    onClick={submit}
                    disabled={!questions.length}
                >
                    Submit Test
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
                SCORE
            ==================================================== */}

            {score !== null && (

                <div className="student-card">

                    <h2>
                        Score: {score}
                    </h2>

                </div>

            )}


            {/* ====================================================
                QUESTIONS
            ==================================================== */}

            <div className="student-list">

                {questions.map((q, i) => (

                    <div
                        className="student-card"
                        key={q.id}
                    >

                        <h3>
                            {i + 1}. {q.questionText}
                        </h3>

                        <input
                            value={
                                answers[q.id] || ""
                            }
                            onChange={(e) =>
                                handleAnswerChange(
                                    q.id,
                                    e.target.value
                                )
                            }
                            placeholder="Your answer"
                        />

                    </div>

                ))}

            </div>


            {/* ====================================================
                EMPTY STATE
            ==================================================== */}

            {!questions.length && !msg && (

                <div className="student-card">

                    <p>
                        No questions available for this category and level.
                    </p>

                </div>

            )}

        </div>
    );
}

