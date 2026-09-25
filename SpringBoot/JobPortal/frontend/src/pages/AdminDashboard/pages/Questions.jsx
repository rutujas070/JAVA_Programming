import React from "react";

import Header from "../components/Header";

const Questions = () => {

  const questions = [
    {
      id: 1,
      question: "What is inheritance in Java?",
      category: "Java",
      topic: "OOP",
      difficulty: "Easy"
    },
    {
      id: 2,
      question: "What is React useEffect?",
      category: "React",
      topic: "Hooks",
      difficulty: "Medium"
    },
    {
      id: 3,
      question: "Explain REST API.",
      category: "Backend",
      topic: "API",
      difficulty: "Easy"
    },
    {
      id: 4,
      question: "What is JWT authentication?",
      category: "Security",
      topic: "Authentication",
      difficulty: "Hard"
    }
  ];


  return (
    <div className="admin-page">

      <Header
        title="Question Management"
        description="Manage categories and interview/test questions."
      />


      {/* Top actions */}

      <div className="admin-question-actions">

        <button className="admin-primary-btn">
          + Add Category
        </button>

        <button className="admin-primary-btn">
          + Add Question
        </button>

      </div>


      {/* Categories */}

      <div className="admin-card">

        <div className="admin-card-header">

          <div>
            <h2>Categories</h2>

            <p>
              Manage question categories
            </p>
          </div>

        </div>


        <div className="admin-category-grid">

          <div className="admin-category">
            <strong>Java</strong>
            <span>124 Questions</span>
          </div>

          <div className="admin-category">
            <strong>React</strong>
            <span>96 Questions</span>
          </div>

          <div className="admin-category">
            <strong>Spring Boot</strong>
            <span>88 Questions</span>
          </div>

          <div className="admin-category">
            <strong>Python</strong>
            <span>74 Questions</span>
          </div>

          <div className="admin-category">
            <strong>Database</strong>
            <span>65 Questions</span>
          </div>

          <div className="admin-category">
            <strong>Security</strong>
            <span>52 Questions</span>
          </div>

        </div>

      </div>


      {/* Question Filters */}

      <div className="admin-toolbar">

        <input
          type="text"
          placeholder="Search question..."
        />

        <select>
          <option>All Categories</option>
          <option>Java</option>
          <option>React</option>
          <option>Spring Boot</option>
          <option>Python</option>
        </select>

        <select>
          <option>All Difficulty</option>
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>
        </select>

      </div>


      {/* Questions */}

      <div className="admin-table-card">

        <div className="admin-table-wrapper">

          <table className="admin-table">

            <thead>

              <tr>
                <th>Question</th>
                <th>Category</th>
                <th>Topic</th>
                <th>Difficulty</th>
                <th>Action</th>
              </tr>

            </thead>


            <tbody>

              {questions.map((item) => (

                <tr key={item.id}>

                  <td>
                    <strong className="admin-question-text">
                      {item.question}
                    </strong>
                  </td>

                  <td>
                    {item.category}
                  </td>

                  <td>
                    {item.topic}
                  </td>

                  <td>

                    <span
                      className={
                        item.difficulty === "Easy"
                          ? "admin-difficulty easy"
                          : item.difficulty === "Medium"
                          ? "admin-difficulty medium"
                          : "admin-difficulty hard"
                      }
                    >
                      {item.difficulty}
                    </span>

                  </td>

                  <td>

                    <div className="admin-action-buttons">

                      <button className="edit">
                        Edit
                      </button>

                      <button className="delete">
                        Delete
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default Questions;