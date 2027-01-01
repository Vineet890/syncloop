import { CameraIcon } from "../ui/Icons";
import { ErrorNotice } from "../ui/Design";

export default function VideoRecorder({
  meetingStatus,
  videoPreviewRef,
  isRecording,
  isStarting,
  isUploading,
  cancelRecording,
  stopRecording,
  startRecording,
  startScreenRecording,
  recordingMode,
  recordingError,
}) {
  return (
    <section className="panel recorder-panel" id="record-update">
      <h2>Record an update</h2>
      <p className="section-copy">
        Share your camera or screen with this thread.
      </p>
      {recordingError && <ErrorNotice>{recordingError}</ErrorNotice>}
      <div className="record-preview">
        <video
          ref={videoPreviewRef}
          autoPlay
          muted
          playsInline
          className={isRecording ? "" : "hidden"}
        />
        {!isRecording && (
          <div>
            <CameraIcon />
            <span>
              {meetingStatus === "Open" ? "Ready to record" : "Thread closed"}
            </span>
          </div>
        )}
      </div>
      {isStarting ? (
        <div className="busy-state" role="status">
          Waiting for recording permission…
        </div>
      ) : isUploading ? (
        <div role="status" className="busy-state">
          Uploading and processing video…
        </div>
      ) : isRecording ? (
        <>
          <div className="record-active" role="status">
            ●{" "}
            {recordingMode === "screen"
              ? "Screen recording"
              : "Camera recording"}{" "}
            in progress
          </div>
          <div className="search-form">
            <button
              className="button secondary-button"
              onClick={cancelRecording}
            >
              Cancel
            </button>
            <button
              className="button primary-button flex-1"
              onClick={stopRecording}
            >
              Stop &amp; upload
            </button>
          </div>
        </>
      ) : meetingStatus === "Open" ? (
        <div className="record-options">
          <button className="button secondary-button" onClick={startRecording}>
            <CameraIcon /> Camera
          </button>
          <button
            className="button secondary-button"
            onClick={startScreenRecording}
          >
            ▣ Screen
          </button>
        </div>
      ) : (
        <p className="section-copy">
          New videos cannot be added to a closed thread.
        </p>
      )}
    </section>
  );
}
