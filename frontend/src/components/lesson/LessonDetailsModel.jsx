import React, { useState, useEffect } from "react";
import styles from "./LessonDetailsModel.module.css";
import { useMutation } from "@tanstack/react-query";
import { useQueryClient } from "@tanstack/react-query";

import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import YouTube from "react-youtube";

import {
  createFeedback,
  updateFeedback,
  deleteFeedback,
  createReply,
  updateReply,
  deleteReply,
  getFeedbacks,
} from "../../services/feedbackService";

import { markLessonAsWatched } from "../../services/progressServices";

// Convert YouTube URL to embed
function getYoutubeEmbedUrl(url) {
  try {
    if (url.includes("watch?v=")) return new URL(url).searchParams.get("v");
    if (url.includes("youtu.be")) return url.split("youtu.be/")[1];
    return url;
  } catch {
    return url;
  }
}

function LessonDetailsModel({ lesson, onClose }) {
  const { token } = useSelector((store) => store.auth);

  const [feedbacks, setFeedbacks] = useState([]);
  const [commentText, setCommentText] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState("");
  const [editFeedbackId, setEditFeedbackId] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [replyingTo, setReplyingTo] = useState(null);
  const [editingReplyId, setEditingReplyId] = useState(null);
  const [editingReplyText, setEditingReplyText] = useState("");
  const queryClient = useQueryClient();

  // Fetch Feedbacks
  const fetchFeedbacks = async () => {
    try {
      const data = await getFeedbacks(lesson._id || lesson.id, token);
      setFeedbacks(data || []);
    } catch (err) {
      toast.error(err.message);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, [lesson, token]);

  // Mark Lesson As Watched
  const { mutate: watchLesson } = useMutation({
    mutationFn: (lessonId) => markLessonAsWatched(lessonId, token),
    onSuccess: (data) => {
      toast.success(data.message);
      // REFRESH LEADERBOARD
      queryClient.invalidateQueries(["leaderboard"]);
    },
    onError: (err) => toast.error(err.message),
  });

  const handleLessonEnd = () => watchLesson(lesson._id);

  // YouTube options
  const youtubeOpts = {
    height: "390",
    width: "640",
    playerVars: { autoplay: 0 },
  };

  // Comment & Reply Mutations
  const { mutate: postComment, isPending } = useMutation({
    mutationFn: ({ lessonId, text }) => createFeedback(lessonId, text, token),
    onSuccess: () => {
      toast.success("Comment added!");
      setCommentText("");
      fetchFeedbacks();
    },
    onError: (err) => toast.error(err.message),
  });

  const { mutate: updateComment, isPending: updating } = useMutation({
    mutationFn: ({ feedbackId, newText }) =>
      updateFeedback(feedbackId, newText, token),
    onSuccess: () => {
      toast.success("Comment updated!");
      setIsEditing(false);
      setEditText("");
      setEditFeedbackId(null);
      fetchFeedbacks();
    },
    onError: (err) => toast.error(err.message),
  });

  const { mutate: removeComment, isPending: deleting } = useMutation({
    mutationFn: ({ feedbackId }) => deleteFeedback(feedbackId, token),
    onSuccess: () => {
      toast.success("Comment deleted!");
      fetchFeedbacks();
    },
    onError: (err) => toast.error(err.message),
  });

  const { mutate: postReply, isPending: replying } = useMutation({
    mutationFn: ({ feedbackId, content }) =>
      createReply(feedbackId, content, token),
    onSuccess: () => {
      toast.success("Reply posted!");
      setReplyText("");
      setReplyingTo(null);
      fetchFeedbacks();
    },
    onError: (err) => toast.error(err.message),
  });

  const { mutate: updateReplyMutate, isPending: updatingReply } = useMutation({
    mutationFn: ({ feedbackId, replyId, content }) =>
      updateReply(feedbackId, replyId, content, token),
    onSuccess: () => {
      toast.success("Reply updated!");
      setEditingReplyId(null);
      setEditingReplyText("");
      fetchFeedbacks();
    },
    onError: (err) => toast.error(err.message),
  });

  const { mutate: removeReply, isPending: deletingReply } = useMutation({
    mutationFn: ({ feedbackId, replyId }) =>
      deleteReply(feedbackId, replyId, token),
    onSuccess: () => {
      toast.success("Reply deleted!");
      fetchFeedbacks();
    },
    onError: (err) => toast.error(err.message),
  });

  // Handlers
  const handlePost = () => {
    const text = commentText.trim();
    if (!text) return toast.error("Write something first");
    postComment({ lessonId: lesson._id || lesson.id, text });
  };

  const handleUpdateSubmit = () => {
    const trimmed = editText.trim();
    if (!trimmed) return toast.error("Comment cannot be empty");
    updateComment({ feedbackId: editFeedbackId, newText: trimmed });
  };

  const handleReply = (feedbackId) => {
    const text = replyText.trim();
    if (!text) return toast.error("Write a reply first");
    postReply({ feedbackId, content: text });
  };

  const handleUpdateReplySubmit = (feedbackId, replyId) => {
    const trimmed = editingReplyText.trim();
    if (!trimmed) return toast.error("Reply cannot be empty");
    updateReplyMutate({ feedbackId, replyId, content: trimmed });
  };

  const handleDeleteComment = (feedbackId) => removeComment({ feedbackId });
  const handleDeleteReply = (feedbackId, replyId) =>
    removeReply({ feedbackId, replyId });

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <h2 className={styles.title}>{lesson.title}</h2>
          <button className={styles.closeBtn} onClick={onClose}>
            ✕
          </button>
        </div>

        <div className={styles.body}>
          {lesson.description && (
            <p className={styles.description}>{lesson.description}</p>
          )}

          {lesson.url && (
            <div className={styles.media}>
              {lesson.url.includes("youtube.com") ||
              lesson.url.includes("youtu.be") ? (
                <div className={styles.videoWrapper}>
                  <YouTube
                    videoId={getYoutubeEmbedUrl(lesson.url)}
                    opts={youtubeOpts}
                    onEnd={handleLessonEnd}
                  />
                </div>
              ) : lesson.url.endsWith(".mp4") ? (
                <div className={styles.videoWrapper}>
                  <video src={lesson.url} controls onEnded={handleLessonEnd} />
                </div>
              ) : lesson.url.endsWith(".mp3") ? (
                <audio src={lesson.url} controls onEnded={handleLessonEnd} />
              ) : null}
            </div>
          )}
        </div>

        {/* Comments Section */}
        <div className={styles.commentsSection}>
          <h3>Comments</h3>

          <div className={styles.commentInputWrap}>
            <textarea
              className={styles.commentInput}
              placeholder="Write a comment..."
              rows={3}
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
            <div className={styles.commentButtons}>
              <button
                className={styles.btnPrimary}
                onClick={handlePost}
                disabled={isPending}
              >
                {isPending ? "Posting..." : "Post"}
              </button>
              <button
                className={styles.btnSecondary}
                onClick={() => setCommentText("")}
              >
                Cancel
              </button>
            </div>
          </div>

          <div className={styles.commentsList}>
            {feedbacks.map((feedback) => (
              <div key={feedback._id} className={styles.commentWrap}>
                <strong>{feedback.user?.name || "Anonymous"}</strong>

                {!isEditing || editFeedbackId !== feedback._id ? (
                  <>
                    <p>{feedback.content}</p>
                    <div className={styles.commentActions}>
                      <button
                        className={styles.btnSecondary}
                        onClick={() => {
                          setIsEditing(true);
                          setEditText(feedback.content);
                          setEditFeedbackId(feedback._id);
                        }}
                      >
                        Edit
                      </button>
                      <button
                        className={styles.btnDanger}
                        onClick={() => handleDeleteComment(feedback._id)}
                        disabled={deleting}
                      >
                        {deleting ? "Deleting..." : "Delete"}
                      </button>
                      <button
                        className={`${styles.btnSecondary} ${styles.btnReply}`}
                        onClick={() => setReplyingTo(feedback._id)}
                      >
                        Reply
                      </button>
                    </div>

                    <div className={styles.replies}>
                      {feedback.replies?.map((r) => (
                        <div key={r._id} className={styles.reply}>
                          <strong>{r.user?.name || "Anonymous"}</strong>
                          {editingReplyId === r._id ? (
                            <div className={styles.commentActions}>
                              <textarea
                                className={styles.commentInput}
                                value={editingReplyText}
                                onChange={(e) =>
                                  setEditingReplyText(e.target.value)
                                }
                              />
                              <button
                                className={styles.btnPrimary}
                                onClick={() =>
                                  handleUpdateReplySubmit(feedback._id, r._id)
                                }
                                disabled={updatingReply}
                              >
                                {updatingReply ? "Saving..." : "Save"}
                              </button>
                              <button
                                className={styles.btnSecondary}
                                onClick={() => {
                                  setEditingReplyId(null);
                                  setEditingReplyText("");
                                }}
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <div>
                              <p>{r.content}</p>
                              <div className={styles.commentActions}>
                                <button
                                  className={styles.btnSecondary}
                                  onClick={() => {
                                    setEditingReplyId(r._id);
                                    setEditingReplyText(r.content);
                                  }}
                                >
                                  Edit
                                </button>
                                <button
                                  className={styles.btnDanger}
                                  onClick={() =>
                                    handleDeleteReply(feedback._id, r._id)
                                  }
                                  disabled={deletingReply}
                                >
                                  Delete
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}

                      {replyingTo === feedback._id && (
                        <div className={styles.inlineReply}>
                          <textarea
                            className={styles.commentInput}
                            placeholder="Write a reply..."
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                          />
                          <div className={styles.commentButtons}>
                            <button
                              className={styles.btnPrimary}
                              onClick={() => handleReply(feedback._id)}
                              disabled={replying}
                            >
                              {replying ? "Replying..." : "Reply"}
                            </button>
                            <button
                              className={styles.btnSecondary}
                              onClick={() => {
                                setReplyingTo(null);
                                setReplyText("");
                              }}
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </>
                ) : (
                  <div className={styles.commentActions}>
                    <textarea
                      className={styles.commentInput}
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                    />
                    <button
                      className={styles.btnPrimary}
                      disabled={updating}
                      onClick={handleUpdateSubmit}
                    >
                      {updating ? "Saving..." : "Save"}
                    </button>
                    <button
                      className={styles.btnSecondary}
                      onClick={() => {
                        setIsEditing(false);
                        setEditText("");
                        setEditFeedbackId(null);
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className={styles.footer}>
          <small>Created: {lesson.createdAt || "N/A"}</small>
        </div>
      </div>
    </div>
  );
}

export default LessonDetailsModel;
