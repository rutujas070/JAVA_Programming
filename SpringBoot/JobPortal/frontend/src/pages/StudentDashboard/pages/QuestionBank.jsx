import React from "react";

import Header from "../components/Header";

const SQuestionBank = () => {
  return (
    <div className="student-page">

      <Header
        title="Question Bank"
        description="Practice interview and technical questions."
      />


      <div className="question-filter-card">

        <div>

          <label>
            Category
          </label>

          <select>
            <option>Programming</option>
            <option>Java</option>
            <option>Spring Boot</option>
            <option>React</option>
            <option>Database</option>
          </select>

        </div>


        <div>

          <label>
            Topic
          </label>

          <select>
            <option>All Topics</option>
            <option>OOP</option>
            <option>Collections</option>
            <option>Exception Handling</option>
            <option>SQL</option>
          </select>

        </div>


        <div>

          <label>
            Level
          </label>

          <select>
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>

        </div>


        <button className="student-primary-btn">
          Start Test
        </button>

      </div>


      <div className="test-info-grid">

        <div className="student-card">

          <span className="test-icon">
            📝
          </span>

          <h3>
            10 Questions
          </h3>

          <p>
            Test contains 10 questions.
          </p>

        </div>


        <div className="student-card">

          <span className="test-icon">
            ⏱️
          </span>

          <h3>
            15 Minutes
          </h3>

          <p>
            Complete the test within time.
          </p>

        </div>


        <div className="student-card">

          <span className="test-icon">
            💯
          </span>

          <h3>
            100 Marks
          </h3>

          <p>
            View your score after submission.
          </p>

        </div>

      </div>

    </div>
  );
};

export default SQuestionBank;