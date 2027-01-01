import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { io } from "socket.io-client";
import { ErrorNotice, Dialog, Status } from "../components/ui/Design";
import { UsersIcon } from "../components/ui/Icons";
import VideoRecorder from "../components/meeting/VideoRecorder";
import VideoThread from "../components/meeting/VideoThread";
import SyncIntelligenceChat from "../components/meeting/SyncIntelligenceChat";
import { apiFetch, API_BASE_URL } from "../utils/api";

export default function MeetingView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [meeting, setMeeting] = useState(null);
  const [workspace, setWorkspace] = useState(null);
  const [replies, setReplies] = useState([]);
  const [isRecording, setIsRecording] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [recordingMode, setRecordingMode] = useState(null);

  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState("");
  const [isChatting, setIsChatting] = useState(false);

  const [comments, setComments] = useState({});
  const [newCommentText, setNewCommentText] = useState({});
  const [activeReplyBox, setActiveReplyBox] = useState(null);

  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [confirmAction, setConfirmAction] = useState(null);
  const [confirmMessage, setConfirmMessage] = useState("");
  const [confirmButtonText, setConfirmButtonText] = useState("Confirm");

  const [recordingError, setRecordingError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [membersDropdownOpen, setMembersDropdownOpen] = useState(false);
  const [isAccessModalOpen, setIsAccessModalOpen] = useState(false);

  const mediaRecorderRef = useRef(null);
  const videoChunksRef = useRef([]);
  const videoPreviewRef = useRef(null);
  const socketRef = useRef(null);

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [meetingError, setMeetingError] = useState(null);
  const [actionError, setActionError] = useState("");
  const [actionNotice, setActionNotice] = useState("");

  useEffect(() => {
    apiFetch(`/api/meetings/${id}`)
      .then(async (res) => {
        if (!res) return null;
        if (res.status === 403) {
          const errData = await res.json();
          setMeetingError(errData.error);
          return null;
        }
        if (!res.ok)
          throw new Error(
            (await res.json()).error || "Unable to open discussion.",
          );
        return res.json();
      })
      .then((data) => {
        if (!data) return;
        setMeeting(data.meeting);
        setReplies(data.replies);
        setWorkspace(data.workspace);

        data.replies.forEach((reply) => {
          apiFetch(`/api/comments/${reply._id}`)
            .then((r) => (r && r.ok ? r.json() : null))
            .then((cData) => {
              if (cData)
                setComments((prev) => ({ ...prev, [reply._id]: cData }));
            });
        });
      })
      .catch((err) =>
        setMeetingError(err.message || "Unable to load discussion."),
      );

    const newSocket = io(
      API_BASE_URL,
      {
        auth: { token: localStorage.getItem("token") },
      },
    );
    socketRef.current = newSocket;
    newSocket.on("connect", () => newSocket.emit("join_meeting", id));

    newSocket.on("new_reply", (newReply) =>
      setReplies((prev) =>
        prev.some((r) => r._id === newReply._id) ? prev : [newReply, ...prev],
      ),
    );
    newSocket.on("reply_deleted", (deletedReplyId) =>
      setReplies((prev) => prev.filter((r) => r._id !== deletedReplyId)),
    );
    newSocket.on("meeting_closed", (updatedMeeting) =>
      setMeeting(updatedMeeting),
    );

    newSocket.on("new_comment", (newComment) => {
      setComments((prev) => ({
        ...prev,
        [newComment.replyId]: (prev[newComment.replyId] || []).some(
          (c) => c._id === newComment._id,
        )
          ? prev[newComment.replyId]
          : [...(prev[newComment.replyId] || []), newComment],
      }));
    });

    newSocket.on("comment_deleted", (deletedCommentId) => {
      setComments((prev) => {
        const newComments = { ...prev };
        Object.keys(newComments).forEach((replyId) => {
          newComments[replyId] = newComments[replyId].filter(
            (c) =>
              c._id !== deletedCommentId &&
              c.parentCommentId !== deletedCommentId,
          );
        });
        return newComments;
      });
    });

    return () => newSocket.disconnect();
  }, [id, attempt]);

  const recordingRequest = useRef(false);
  const mounted = useRef(false);
  const [isStarting, setIsStarting] = useState(false);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      const recorder = mediaRecorderRef.current;
      if (recorder?.state === "recording") {
        recorder.onstop = null;
        recorder.stop();
      }
      recorder?.stream.getTracks().forEach((track) => track.stop());
    };
  }, []);

  const stopRecording = () => {
    const recorder = mediaRecorderRef.current;
    if (recorder?.state !== "recording") return;
    setIsUploading(true);
    recorder.stop();
    recorder.stream.getTracks().forEach((track) => track.stop());
    if (videoPreviewRef.current) videoPreviewRef.current.srcObject = null;
    setIsRecording(false);
    setRecordingMode(null);
  };

  const cancelRecording = () => {
    const recorder = mediaRecorderRef.current;
    if (recorder?.state !== "recording") return;
    recorder.onstop = null;
    recorder.stop();
    recorder.stream.getTracks().forEach((track) => track.stop());
    if (videoPreviewRef.current) videoPreviewRef.current.srcObject = null;
    videoChunksRef.current = [];
    setIsRecording(false);
    setRecordingMode(null);
  };

  const startCapture = async (mode) => {
    if (
      recordingRequest.current ||
      mediaRecorderRef.current?.state === "recording" ||
      isUploading
    )
      return;
    recordingRequest.current = true;
    setIsStarting(true);
    setRecordingError("");
    const acquired = [];
    try {
      let stream;
      if (mode === "camera") {
        stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });
        acquired.push(stream);
      } else {
        const screen = await navigator.mediaDevices.getDisplayMedia({
          video: { cursor: "always" },
          audio: true,
        });
        acquired.push(screen);
        let mic;
        try {
          mic = await navigator.mediaDevices.getUserMedia({ audio: true });
          acquired.push(mic);
        } catch {
          /* Screen audio remains available if provided by the browser. */
        }
        stream = mic
          ? new MediaStream([
              ...screen.getVideoTracks(),
              ...mic.getAudioTracks(),
              ...screen.getAudioTracks(),
            ])
          : screen;
      }
      if (!mounted.current) {
        acquired.forEach((s) => s.getTracks().forEach((t) => t.stop()));
        return;
      }
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      videoChunksRef.current = [];
      recorder.ondataavailable = (event) => {
        if (event.data.size) videoChunksRef.current.push(event.data);
      };
      recorder.onstop = handleUpload;
      if (mode === "screen") stream.getVideoTracks()[0].onended = stopRecording;
      if (videoPreviewRef.current) videoPreviewRef.current.srcObject = stream;
      recorder.start();
      setIsRecording(true);
      setRecordingMode(mode);
    } catch (error) {
      acquired.forEach((s) => s.getTracks().forEach((t) => t.stop()));
      if (mounted.current)
        setRecordingError(
          mode === "camera"
            ? "Camera or microphone access was denied. Check your browser permissions and try again."
            : "Screen sharing was cancelled or denied. You can try again.",
        );
      console.error("Recording could not start", error);
    } finally {
      recordingRequest.current = false;
      if (mounted.current) setIsStarting(false);
    }
  };
  const startRecording = () => startCapture("camera");
  const startScreenRecording = () => startCapture("screen");

  const handleUpload = async () => {
    setIsUploading(true);
    try {
      const videoBlob = new Blob(videoChunksRef.current, {
        type: mediaRecorderRef.current?.mimeType || "video/webm",
      });
      const formData = new FormData();
      formData.append("video", videoBlob, "reply.webm");
      formData.append("meetingId", id);

      const response = await apiFetch("/api/replies", {
        method: "POST",
        body: formData,
      });
      if (!response.ok) {
        const errorData = await response.json();
        setRecordingError(
          errorData.error || "Upload failed. Record and try again.",
        );
        console.error("Backend Error:", errorData);
      } else {
        const reply = await response.json();
        setReplies((prev) =>
          prev.some((r) => r._id === reply._id) ? prev : [reply, ...prev],
        );
      }
    } catch (err) {
      setRecordingError(
        "Upload failed. Please check your connection and try again.",
      );
      console.error("Network Error:", err);
    }
    setIsUploading(false);
  };

  const handleDeleteVideo = (replyId) => {
    setConfirmMessage(
      "Are you sure you want to permanently delete this video? This cannot be undone.",
    );
    setConfirmButtonText("Delete Video");
    setConfirmAction(() => async () => {
      try {
        const res = await apiFetch(`/api/replies/${replyId}`, {
          method: "DELETE",
        });
        if (!res.ok) throw new Error("Could not delete video.");
        setReplies((prev) => prev.filter((reply) => reply._id !== replyId));
      } catch (e) {
        setActionError(e.message);
      }
      setShowConfirmModal(false);
    });
    setShowConfirmModal(true);
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setActionNotice("Thread link copied.");
    } catch {
      setActionError(
        "Could not copy the link. Copy the address from your browser.",
      );
    }
  };

  const handleCloseMeeting = () => {
    setConfirmMessage(
      "Are you sure you want to lock this meeting? Once closed, no one can upload new videos.",
    );
    setConfirmButtonText("Lock Meeting");
    setConfirmAction(() => async () => {
      try {
        const res = await apiFetch(`/api/meetings/${id}/close`, {
          method: "PUT",
        });
        if (!res.ok) throw new Error("Could not close discussion.");
        setMeeting(await res.json());
      } catch (e) {
        setActionError(e.message);
      }
      setShowConfirmModal(false);
    });
    setShowConfirmModal(true);
  };

  const handleDeleteComment = (commentId) => {
    setConfirmMessage(
      "Delete this comment? Nested replies will also be removed.",
    );
    setConfirmButtonText("Delete Comment");
    setConfirmAction(() => async () => {
      try {
        const res = await apiFetch(`/api/comments/${commentId}`, {
          method: "DELETE",
        });
        if (!res.ok) throw new Error("Could not delete comment.");
        setComments((prev) =>
          Object.fromEntries(
            Object.entries(prev).map(([key, list]) => [
              key,
              list.filter(
                (c) => c._id !== commentId && c.parentCommentId !== commentId,
              ),
            ]),
          ),
        );
      } catch (e) {
        setActionError(e.message);
      }
      setShowConfirmModal(false);
    });
    setShowConfirmModal(true);
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!chatInput.trim() || isChatting) return;

    const userMessage = { role: "user", text: chatInput };
    setChatMessages((prev) => [...prev, userMessage]);
    setChatInput("");
    setIsChatting(true);

    try {
      const response = await apiFetch(`/api/meetings/${id}/chat`, {
        method: "POST",
        body: JSON.stringify({ message: userMessage.text }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to answer.");
      setChatMessages((prev) => [...prev, { role: "ai", text: data.answer }]);
    } catch (error) {
      setChatMessages((prev) => [
        ...prev,
        { role: "ai", text: error.message + " Please try again." },
      ]);
      setChatInput(userMessage.text);
    } finally {
      setIsChatting(false);
    }
  };

  const handlePostComment = async (replyId, parentCommentId = null) => {
    const textKey = parentCommentId ? parentCommentId : replyId;
    const text = newCommentText[textKey];
    if (!text || !text.trim()) return;

    try {
      const response = await apiFetch("/api/comments", {
        method: "POST",
        body: JSON.stringify({ replyId, text, parentCommentId }),
      });
      if (!response.ok)
        throw new Error(
          (await response.json()).error || "Unable to post comment.",
        );
    } catch (e) {
      setActionError(e.message);
      return;
    }

    setNewCommentText((prev) => ({ ...prev, [textKey]: "" }));
    if (parentCommentId) setActiveReplyBox(null);
  };

  if (!meeting)
    return (
      <div className="page">
        <button
          className="button secondary-button mb-5"
          onClick={() => navigate("/")}
        >
          Back to workspace
        </button>
        {meetingError ? (
          <ErrorNotice
            retry={() => {
              setMeetingError(null);
              setAttempt((v) => v + 1);
            }}
          >
            {meetingError}
          </ErrorNotice>
        ) : (
          <div className="busy-state" role="status">
            Loading discussion...
          </div>
        )}
      </div>
    );

  return (
    <div className="flex flex-col min-h-screen overflow-y-auto bg-background text-foreground">
      <div className="meeting-page">
        <div className="meeting-breadcrumb">
          <button onClick={() => navigate("/")}>← Workspace home</button>
          <span>/</span>
          <span>Discussion</span>
        </div>
        {actionNotice && (
          <div className="success-notice" role="status">
            {actionNotice}
            <button className="ml-3" onClick={() => setActionNotice("")}>
              Dismiss
            </button>
          </div>
        )}
        {actionError && (
          <ErrorNotice>
            {actionError}
            <button onClick={() => setActionError("")}>Dismiss</button>
          </ErrorNotice>
        )}
        <div className="meeting-grid">
          {/* LEFT COLUMN: VIDEOS & THREADS */}
          <div className="meeting-main">
            <div className="panel meeting-heading">
              <div>
                <p className="eyebrow">{workspace?.name || "Discussion"}</p>
                <h1 className="meeting-title">{meeting.title}</h1>
                <p className="mb-4 text-muted-foreground">{meeting.agenda}</p>
                <div className="flex flex-wrap items-center gap-4">
                  <Status status={meeting.status} />
                  {workspace && workspace.members && (
                    <div className="relative">
                      <button
                        onClick={() =>
                          setMembersDropdownOpen(!membersDropdownOpen)
                        }
                        className="button secondary-button"
                        aria-expanded={membersDropdownOpen}
                      >
                        <UsersIcon />
                        {workspace.members.length}{" "}
                        {workspace.members.length === 1 ? "Member" : "Members"}
                      </button>

                      {membersDropdownOpen && (
                        <div className="absolute left-0 z-50 w-56 p-2 mt-2 overflow-y-auto border shadow-lg max-h-72 rounded-xl bg-popover text-popover-foreground animate-in fade-in slide-in-from-top-2">
                          <div className="px-4 py-2 mb-2 border-b">
                            <p className="text-sm font-bold">Team Members</p>
                          </div>
                          {workspace.members.map((member) => (
                            <div
                              key={member._id}
                              className="flex items-center gap-3 px-4 py-2"
                            >
                              <div className="flex items-center justify-center flex-shrink-0 w-8 h-8 text-xs font-bold rounded-full bg-primary text-primary-foreground">
                                {member.name
                                  ? member.name.charAt(0).toUpperCase()
                                  : "U"}
                              </div>
                              <div className="overflow-hidden">
                                <div className="text-sm font-medium truncate">
                                  {member.name || "User"}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="meeting-actions">
                <a
                  href="#record-update"
                  className="button primary-button mobile-record-jump"
                >
                  Record update
                </a>
                {(workspace?.ownerId === user.id ||
                  meeting.allowedUsers?.includes(user.id)) && (
                  <button
                    className="button secondary-button"
                    onClick={() => setIsAccessModalOpen(true)}
                  >
                    Manage access
                  </button>
                )}
                <details className="thread-more">
                  <summary className="button secondary-button">
                    More actions <span>⌄</span>
                  </summary>
                  <div className="thread-action-menu">
                    <button onClick={copyLink}>Copy link</button>
                    {workspace &&
                      user.id === workspace.ownerId &&
                      meeting.status === "Open" && (
                        <button
                          className="text-destructive"
                          onClick={handleCloseMeeting}
                        >
                          Close thread
                        </button>
                      )}
                  </div>
                </details>
              </div>
            </div>

            <VideoThread
              replies={replies}
              workspace={workspace}
              comments={comments}
              user={user}
              handleDeleteVideo={handleDeleteVideo}
              handleDeleteComment={handleDeleteComment}
              activeReplyBox={activeReplyBox}
              setActiveReplyBox={setActiveReplyBox}
              newCommentText={newCommentText}
              setNewCommentText={setNewCommentText}
              handlePostComment={handlePostComment}
            />
          </div>

          {/* RIGHT COLUMN: RECORDING & CHAT */}
          <div className="meeting-support">
            <VideoRecorder
              meetingStatus={meeting.status}
              videoPreviewRef={videoPreviewRef}
              isRecording={isRecording}
              isStarting={isStarting}
              isUploading={isUploading}
              cancelRecording={cancelRecording}
              stopRecording={stopRecording}
              startRecording={startRecording}
              startScreenRecording={startScreenRecording}
              recordingMode={recordingMode}
              recordingError={recordingError}
            />

            <SyncIntelligenceChat
              chatMessages={chatMessages}
              chatInput={chatInput}
              setChatInput={setChatInput}
              handleSendMessage={handleSendMessage}
              isChatting={isChatting}
            />
          </div>
        </div>
      </div>

      {/* CONFIRM MODAL */}
      {showConfirmModal && (
        <Dialog
          title="Confirm action"
          onClose={() => setShowConfirmModal(false)}
        >
          <h3 className="mb-2 text-xl font-bold tracking-tight">
            Are you sure?
          </h3>
          <p className="mb-6 text-muted-foreground">{confirmMessage}</p>
          <div className="flex justify-end gap-3">
            <button
              autoFocus
              onClick={() => setShowConfirmModal(false)}
              className="px-4 py-2 text-sm font-medium transition-colors border rounded-md hover:bg-accent hover:text-accent-foreground"
            >
              Cancel
            </button>
            <button
              onClick={confirmAction}
              className="px-4 py-2 text-sm font-medium text-white transition-colors bg-red-600 rounded-md hover:bg-red-700"
            >
              {confirmButtonText}
            </button>
          </div>
        </Dialog>
      )}

      {/* MANAGE ACCESS MODAL */}
      {isAccessModalOpen && workspace && (
        <Dialog
          title="Manage thread access"
          onClose={() => setIsAccessModalOpen(false)}
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold tracking-tight">
              Manage Thread Access
            </h3>
            <button
              autoFocus
              aria-label="Close access dialog"
              onClick={() => setIsAccessModalOpen(false)}
              className="text-muted-foreground hover:text-foreground"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>
          <p className="mb-6 text-sm text-muted-foreground">
            Select team members to add to this discussion.
          </p>

          <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
            {workspace.members.filter((m) => m._id !== user.id).length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No other members in this workspace yet.
              </p>
            ) : (
              workspace.members
                .filter((m) => m._id !== user.id)
                .map((member) => {
                  const isAllowed = meeting?.allowedUsers?.includes(member._id);
                  return (
                    <div
                      key={member._id}
                      className="flex items-center justify-between p-3 border rounded-lg"
                    >
                      <div>
                        <p className="font-medium text-sm">
                          {member.name || member.email}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {member.email}
                        </p>
                      </div>
                      <button
                        onClick={async () => {
                          if (isAllowed) {
                            const response = await apiFetch(
                              `/api/meetings/${id}/remove-user`,
                              {
                                method: "DELETE",
                                body: JSON.stringify({ userId: member._id }),
                              },
                            );
                            if (!response.ok) {
                              setActionError("Could not update thread access.");
                              return;
                            }
                            setMeeting((prev) => ({
                              ...prev,
                              allowedUsers: prev.allowedUsers.filter(
                                (u) => u !== member._id,
                              ),
                            }));
                          } else {
                            const response = await apiFetch(
                              `/api/meetings/${id}/add-user`,
                              {
                                method: "POST",
                                body: JSON.stringify({ userId: member._id }),
                              },
                            );
                            if (!response.ok) {
                              setActionError("Could not update thread access.");
                              return;
                            }
                            setMeeting((prev) => ({
                              ...prev,
                              allowedUsers: [
                                ...(prev.allowedUsers || []),
                                member._id,
                              ],
                            }));
                          }
                        }}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${isAllowed ? "bg-red-500/10 text-red-600 hover:bg-red-500/20" : "bg-primary text-primary-foreground hover:bg-primary/90"}`}
                      >
                        {isAllowed ? "Remove" : "Add"}
                      </button>
                    </div>
                  );
                })
            )}
          </div>
        </Dialog>
      )}
    </div>
  );
}
