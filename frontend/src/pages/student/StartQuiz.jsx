import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import Loader from "../../components/Loader";
import styles from "./StartQuiz.module.css";
import { getSingleQuiz, submitQuiz } from "../../services/quizServices";

function StartQuiz() {
  const { quizId } = useParams();
  const { token } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});

  // ---------------- Get Single Quiz ----------------
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["single-quiz", quizId],
    queryFn: () => getSingleQuiz(quizId, token),
    enabled: !!quizId && !!token,
  });

  // ---------------- Submit Quiz Mutation ----------------
  const { mutate: submitQuizNow, isPending } = useMutation({
    mutationFn: ({ answersArray }) => submitQuiz(quizId, answersArray, token),

    onSuccess: () => {
      toast.success("Quiz submitted successfully!");
      queryClient.invalidateQueries(["my-progress"]);
      navigate("/dashboard/quiz-student");
    },

    onError: (err) => {
      console.error("Submit Quiz API Error:", err);
      toast.error(err?.response?.data?.message || "Submission failed!");
    },
  });

  // ---------------- Navigation Handlers ----------------
  const handleNext = () => setCurrentQuestionIndex((prev) => prev + 1);
  const handlePrev = () => setCurrentQuestionIndex((prev) => prev - 1);

  // ---------------- Handle Submit ----------------
  const handleSubmit = () => {
    if (Object.keys(answers).length === 0) {
      toast.error("Please select answers before submitting!");
      return;
    }

    // Convert to correct backend format
    const answersArray = Object.entries(answers).map(
      ([questionId, selectedOption]) => ({
        questionId: questionId.toString(),
        selectedOption,
      })
    );

    submitQuizNow({ answersArray });
  };

  if (isLoading) return <Loader />;
  if (isError) return <p className={styles.error}>{error.message}</p>;

  const quiz = data?.quiz;
  const question = quiz?.questions?.[currentQuestionIndex];

  if (!question) return <p>No questions found.</p>;

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>{quiz?.title}</h1>
      <p className={styles.description}>{quiz?.description}</p>

      <div className={styles.questionCard}>
        <h3 className={styles.question}>
          {currentQuestionIndex + 1}. {question.question}
        </h3>

        {question.options?.map((opt) => (
          <label key={opt} className={styles.option}>
            <input
              type="radio"
              name={question._id}
              value={opt}
              checked={answers[question._id] === opt}
              onChange={() =>
                setAnswers((prev) => ({ ...prev, [question._id]: opt }))
              }
              className={styles.radio}
            />
            {opt}
          </label>
        ))}
      </div>

      <div className={styles.navigationButtons}>
        {currentQuestionIndex > 0 && (
          <button onClick={handlePrev} className={styles.navBtn}>
            Previous
          </button>
        )}

        {currentQuestionIndex < quiz.questions.length - 1 ? (
          <button onClick={handleNext} className={styles.navBtn}>
            Next
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            className={styles.submitBtn}
            disabled={isPending}
          >
            {isPending ? "Submitting..." : "Submit Quiz"}
          </button>
        )}
      </div>
    </div>
  );
}

export default StartQuiz;
