import React, { useState, useEffect } from "react";
import "../css/QuestionManagement.css";

function QuestionManagement({ quiz, onBack }) {
  const [questions, setQuestions] = useState([]);

  const [question, setQuestion] = useState("");
  const [option1, setOption1] = useState("");
  const [option2, setOption2] = useState("");
  const [option3, setOption3] = useState("");
  const [option4, setOption4] = useState("");
  const [correctAnswer, setCorrectAnswer] = useState("");
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_URL = `http://127.0.0.1:8000/api/quizzes/${quiz?.id}/questions/`;
  console.log("Selected Quiz:", quiz);

  // Fetch Questions
  async function fetchQuestions() {
    if (!quiz?.id) return;

    try {
      setLoading(true);

      const response = await fetch(API_URL);

      if (!response.ok) {
        const errorData = await response.json();
        console.log("Fetch API Error:", errorData);
        throw new Error("Failed to fetch questions");
      }

      const data = await response.json();

      const formattedQuestions = data.map((q) => ({
        id: q.id,
        question: q.question_text,
        options: [
          q.option_a,
          q.option_b,
          q.option_c,
          q.option_d
        ],
        answer: q.correct_answer
      }));

      setQuestions(formattedQuestions);

    } catch (error) {
      console.error("Question Fetch Error:", error);
      alert("Questions Load Failed! Check Console.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchQuestions();
  }, [quiz?.id]);

  // Clear Form
  function clearForm() {
    setQuestion("");
    setOption1("");
    setOption2("");
    setOption3("");
    setOption4("");
    setCorrectAnswer("");
    setEditId(null);
  }

  // Add Question
  async function handleAddQuestion(e) {
    e.preventDefault();

    const questionData = {
      question_text: question,
      option_a: option1,
      option_b: option2,
      option_c: option3,
      option_d: option4,
      correct_answer: correctAnswer,
      quiz: quiz.id
    };

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(questionData)
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.log("Add API Error:", errorData);
        alert("Question Add Failed! Check Console.");
        return;
      }

      alert("Question Added Successfully!");

      clearForm();
      await fetchQuestions();

    } catch (error) {
      console.error("Add Question Error:", error);
      alert("Backend Connection Failed!");
    }
  }

  // Edit Question
  function handleEditQuestion(q) {
    setEditId(q.id);
    setQuestion(q.question);
    setOption1(q.options[0]);
    setOption2(q.options[1]);
    setOption3(q.options[2]);
    setOption4(q.options[3]);
    setCorrectAnswer(q.answer);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  // Update Question
  async function handleUpdateQuestion(e) {
    e.preventDefault();

    const questionData = {
      question_text: question,
      option_a: option1,
      option_b: option2,
      option_c: option3,
      option_d: option4,
      correct_answer: correctAnswer,
      quiz: quiz.id
    };

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/quizzes/questions/${editId}/`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(questionData)
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        console.log("Update API Error:", errorData);
        alert("Question Update Failed! Check Console.");
        return;
      }

      alert("Question Updated Successfully!");

      clearForm();
      await fetchQuestions();

    } catch (error) {
      console.error("Update Question Error:", error);
      alert("Backend Connection Failed!");
    }
  }

  // Delete Question
  async function handleDeleteQuestion(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this Question?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/quizzes/questions/${id}/`,
        {
          method: "DELETE"
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        console.log("Delete API Error:", errorData);
        alert("Question Delete Failed!");
        return;
      }

      alert("Question Deleted Successfully!");

      if (editId === id) {
        clearForm();
      }

      await fetchQuestions();

    } catch (error) {
      console.error("Delete Question Error:", error);
      alert("Backend Connection Failed!");
    }
  }

  return (
    <div className="question-management-page">

      {/* Header */}
      <div className="question-header">
        <button onClick={onBack}>
          ← Back to Dashboard
        </button>

        <h1>{quiz.title || quiz.name}</h1>
        <p>Manage Questions and Answers</p>
      </div>

      {/* Question Form */}
      <div className="question-form-box">

        <h2>
          {editId === null ? "Add New Question" : "Edit Question"}
        </h2>

        <form
          onSubmit={
            editId === null
              ? handleAddQuestion
              : handleUpdateQuestion
          }
        >

          <label>Question</label>
          <textarea
            placeholder="Enter your Question"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            required
          />

          <label>Option A</label>
          <input
            type="text"
            placeholder="Enter Option A"
            value={option1}
            onChange={(e) => setOption1(e.target.value)}
            required
          />

          <label>Option B</label>
          <input
            type="text"
            placeholder="Enter Option B"
            value={option2}
            onChange={(e) => setOption2(e.target.value)}
            required
          />

          <label>Option C</label>
          <input
            type="text"
            placeholder="Enter Option C"
            value={option3}
            onChange={(e) => setOption3(e.target.value)}
            required
          />

          <label>Option D</label>
          <input
            type="text"
            placeholder="Enter Option D"
            value={option4}
            onChange={(e) => setOption4(e.target.value)}
            required
          />

          <label>Correct Answer</label>
          <select
            value={correctAnswer}
            onChange={(e) => setCorrectAnswer(e.target.value)}
            required
          >
            <option value="">Select Correct Answer</option>

            <option value={option1} disabled={!option1}>
              Option A - {option1}
            </option>

            <option value={option2} disabled={!option2}>
              Option B - {option2}
            </option>

            <option value={option3} disabled={!option3}>
              Option C - {option3}
            </option>

            <option value={option4} disabled={!option4}>
              Option D - {option4}
            </option>
          </select>

          <div className="question-form-buttons">

            <button type="submit">
              {editId === null ? "Add Question" : "Update Question"}
            </button>

            <button type="button" onClick={clearForm}>
              Clear
            </button>

          </div>
        </form>
      </div>

      {/* Question List */}
      <div className="question-list">

        <h2>All Questions ({questions.length})</h2>

        {loading ? (
          <p>Loading Questions...</p>
        ) : questions.length === 0 ? (
          <p>No Questions Available. Add your first Question.</p>
        ) : (
          questions.map((q, index) => (

            <div className="question-card" key={q.id}>

              <h3>
                Q{index + 1}. {q.question}
              </h3>

              <div className="question-options">
                {q.options.map((option, i) => (
                  <p key={i}>
                    {String.fromCharCode(65 + i)}. {option}
                    {option === q.answer && " ✓"}
                  </p>
                ))}
              </div>

              <p className="correct-answer">
                Correct Answer: {q.answer}
              </p>

              <div className="question-card-buttons">

                <button onClick={() => handleEditQuestion(q)}>
                  Edit
                </button>

                <button onClick={() => handleDeleteQuestion(q.id)}>
                  Delete
                </button>

              </div>
            </div>

          ))
        )}
      </div>

    </div>
  );
}

export default QuestionManagement;