import { TrashIcon, CameraIcon } from "../ui/Icons";
import { Avatar, EmptyState } from "../ui/Design";
import { MessageText } from "./SyncIntelligenceChat";

export default function VideoThread({
  replies,
  comments,
  user,
  workspace,
  handleDeleteVideo,
  handleDeleteComment,
  activeReplyBox,
  setActiveReplyBox,
  newCommentText,
  setNewCommentText,
  handlePostComment,
}) {
  function composer(replyId, parentId = null) {
    const key = parentId || replyId;
    return (
      <form
        className="search-form comment-form"
        onSubmit={(e) => {
          e.preventDefault();
          handlePostComment(replyId, parentId);
        }}
      >
        <input
          className="field"
          maxLength={1000}
          aria-label={parentId ? "Reply to comment" : "Add comment"}
          placeholder={parentId ? "Write a reply…" : "Add a comment…"}
          value={newCommentText[key] || ""}
          onChange={(e) =>
            setNewCommentText((prev) => ({ ...prev, [key]: e.target.value }))
          }
        />
        <button
          className="button primary-button"
          disabled={!newCommentText[key]?.trim()}
        >
          Send
        </button>
      </form>
    );
  }
  function discussion(all, replyId, parentId = null, depth = 0) {
    return all
      .filter((c) => (c.parentCommentId || null) === parentId)
      .map((c) => (
        <div
          className={"comment-entry " + (depth ? "nested-comment" : "")}
          key={c._id}
        >
          <div className="comment-body">
            <Avatar name={c.userName} />
            <div className="min-w-0 flex-1">
              <div className="comment-meta">
                <b>{c.userName || "Member"}</b>
                {c.createdAt && (
                  <time>{new Date(c.createdAt).toLocaleString()}</time>
                )}
              </div>
              <p>{c.text}</p>
              <div className="comment-actions">
                <button
                  onClick={() =>
                    setActiveReplyBox(activeReplyBox === c._id ? null : c._id)
                  }
                >
                  Reply
                </button>
                {c.userId === user.id && (
                  <button
                    aria-label="Delete comment"
                    onClick={() => handleDeleteComment(c._id)}
                  >
                    <TrashIcon />
                  </button>
                )}
              </div>
              {activeReplyBox === c._id && composer(replyId, c._id)}
            </div>
          </div>
          {depth < 20 && discussion(all, replyId, c._id, depth + 1)}
        </div>
      ));
  }
  return (
    <section className="video-thread">
      <h2 className="section-title">
        Video discussion{" "}
        <span className="text-muted-foreground text-sm">
          · {replies.length}
        </span>
      </h2>
      {!replies.length ? (
        <EmptyState title="Start the conversation">
          Record an update to share context, decisions or questions with your
          team.
        </EmptyState>
      ) : (
        replies.map((r) => {
          const author =
            workspace?.members?.find((m) => m._id === r.userId)?.name ||
            (r.userId === user.id ? user.name : "Workspace member");
          const all = comments[r._id] || [];
          return (
            <article key={r._id} className="panel video-entry">
              <header className="video-entry-header">
                <Avatar name={author} />
                <div>
                  <b>{author}</b>
                  <time>{new Date(r.createdAt).toLocaleString()}</time>
                </div>
                {r.userId === user.id && (
                  <button
                    className="icon-button ml-auto"
                    aria-label="Delete video"
                    onClick={() => handleDeleteVideo(r._id)}
                  >
                    <TrashIcon />
                  </button>
                )}
              </header>
              {r.videoUrl ? (
                <video
                  className="thread-video"
                  src={r.videoUrl}
                  controls
                  preload="metadata"
                  playsInline
                />
              ) : (
                <div className="busy-state">
                  <CameraIcon /> Video unavailable
                </div>
              )}
              <div className="video-summary">
                <h3>AI summary</h3>
                {r.textContent ? (
                  <MessageText text={r.textContent} />
                ) : (
                  <p className="section-copy">
                    No summary available for this update.
                  </p>
                )}
              </div>
              {r.transcript && (
                <details className="transcript">
                  <summary>View transcript</summary>
                  <div className="message-text whitespace-pre-wrap">
                    {r.transcript}
                  </div>
                </details>
              )}
              <section className="video-discussion">
                <h3>
                  Discussion{" "}
                  <span className="text-muted-foreground text-sm">
                    · {all.length}
                  </span>
                </h3>
                {all.length ? (
                  discussion(all, r._id)
                ) : (
                  <p className="section-copy">No comments yet.</p>
                )}
                {composer(r._id)}
              </section>
            </article>
          );
        })
      )}
    </section>
  );
}
