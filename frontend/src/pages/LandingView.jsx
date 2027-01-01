import { useState } from "react";
import { Link } from "react-router-dom";
import { Brand, ThemeButton, Status, Avatar } from "../components/ui/Design";
import { CameraIcon, SearchIcon, UsersIcon } from "../components/ui/Icons";

const repo = "https://github.com/Vineet890/syncloop";

function Preview() {
  return (
    <div
      className="preview-wrap"
      aria-label="Illustrative sample SyncLoop workspace"
    >
      <div className="preview-toolbar">
        <span className="window-dots">
          <i />
          <i />
          <i />
        </span>
        <span>Engineering / Discussions</span>
        <span className="sample-label">Sample workspace</span>
      </div>
      <div className="preview-grid">
        <aside className="preview-sidebar">
          <div className="preview-brand">
            ∞ <b>SyncLoop</b>
          </div>
          <div className="preview-workspace">
            <Avatar name="Engineering" />
            <span>
              Engineering<small>Workspace</small>
            </span>
          </div>
          <span>Home</span>
          <span>Analytics &amp; Search</span>
          <span>Team</span>
          <hr />
          <small>DISCUSSIONS</small>
          <b className="preview-selected">Sprint planning</b>
          <span>Release checklist</span>
          <span>API documentation</span>
        </aside>
        <div className="preview-main">
          <div className="preview-crumb">Threads / Sprint planning</div>
          <h3>Sprint planning — API integration</h3>
          <div className="flex items-center gap-2">
            <Status status="Open" />
            <small>Engineering</small>
          </div>
          <div className="preview-entry">
            <div className="preview-person">
              <Avatar name="Maya" />
              <div>
                <b>Maya Chen</b>
                <small>Video update · example</small>
              </div>
            </div>
            <div className="code-video">
              <div className="code-top">
                <span>api/client.ts</span>
                <span>● ○ ○</span>
              </div>
              <div className="code-body">
                <div>
                  <em>01</em> <strong>async function</strong> getProject(id){" "}
                  {"{"}
                </div>
                <div>
                  <em>02</em> &nbsp; const response = <strong>await</strong>{" "}
                  api.get(id);
                </div>
                <div>
                  <em>03</em> &nbsp; return response.data;
                </div>
                <div>
                  <em>04</em> {"}"}
                </div>
                <div className="code-highlight">
                  <em>05</em> // Validate response schema
                </div>
              </div>
              <div className="video-caption">
                <span>▸ &nbsp; API integration walkthrough</span>
                <small>Illustration</small>
              </div>
            </div>
            <div className="preview-summary">
              <b>AI summary</b>
              <p>
                The team will standardize the API client and handle
                authentication errors in one place.
              </p>
              <div className="action-line">
                ✓ &nbsp; Add response validation
              </div>
              <div className="action-line">✓ &nbsp; Review retry behavior</div>
            </div>
            <div className="preview-comment">
              <Avatar name="Jordan" />
              <div>
                <b>Jordan Lee</b>
                <p>Can we reuse the client for the dashboard?</p>
              </div>
            </div>
          </div>
        </div>
        <aside className="preview-assistant">
          <b>Sync Intelligence</b>
          <p>Ask about this thread.</p>
          <div className="preview-question">What are the key decisions?</div>
          <div className="preview-answer">
            <small>Sync Intelligence</small>
            <p>
              Use a shared API client, validate responses, and centralize
              authentication errors.
            </p>
          </div>
          <div className="preview-input">
            Ask a question… <span>↑</span>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default function LandingView({ isDarkMode, toggleDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="marketing">
      <header className="marketing-nav">
        <div className="marketing-nav-inner">
          <Brand />
          <nav
            aria-label="Main navigation"
            className={menuOpen ? "public-links open" : "public-links"}
          >
            <a href="#product" onClick={() => setMenuOpen(false)}>
              Product
            </a>
            <a href="#how-it-works" onClick={() => setMenuOpen(false)}>
              How it works
            </a>
            <a href={repo} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          </nav>
          <div className="nav-actions">
            <ThemeButton
              isDarkMode={isDarkMode}
              toggleDarkMode={toggleDarkMode}
            />
            <Link className="sign-in-link" to="/login">
              Sign in
            </Link>
            <Link
              className="button primary-button nav-cta"
              to="/login?mode=register"
            >
              Get started <span>↗</span>
            </Link>
            <button
              className="icon-button mobile-menu"
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              ☰
            </button>
          </div>
        </div>
      </header>
      <main>
        <section className="hero marketing-container">
          <div className="hero-layout">
            <div>
              <p className="eyebrow">
                <span /> ASYNCHRONOUS COLLABORATION
              </p>
              <h1>
                Stay in sync.
                <br />
                <span>Skip the meeting.</span>
              </h1>
            </div>
            <div className="hero-copy">
              <p>
                Record an update, share context, and move work forward — without
                finding another time to meet.
              </p>
              <div className="hero-actions">
                <Link
                  className="button primary-button"
                  to="/login?mode=register"
                >
                  Get started <span>↗</span>
                </Link>
                <a className="button secondary-button" href="#how-it-works">
                  See how it works <span>↓</span>
                </a>
              </div>
              <small>Built for distributed engineering teams.</small>
            </div>
          </div>
          <div className="hero-product-stage">
            <div className="context-system">
              <div className="context-title"><span>FROM UPDATE TO DECISION</span><p>One thread. Shared understanding.</p></div>
              <div className="context-map" aria-label="Recording flows into a summary, followed by a team discussion">
                {[
                  ["01", "Record", "Camera and screen", "▣"],
                  ["02", "Understand", "Summary and transcript", "≡"],
                  ["03", "Respond", "Discussion and decisions", "↗"],
                ].map(([number, title, description, icon]) => (
                  <div className="context-node" key={number}>
                    <div className="context-object" aria-hidden="true"><div className="context-object-top">{icon}</div><div className="context-object-side" /></div>
                    <div><b>{title}</b><small>{description}</small></div>
                  </div>
                ))}
              </div>
            </div>
            <Preview />
          </div>
          <div className="preview-footnote">
            <span>SyncLoop product demonstration</span>
            <span>Illustrative discussion · sample content</span>
          </div>
        </section>
        <section id="product" className="marketing-container feature-section">
          <div className="section-intro">
            <p className="eyebrow">THE PRODUCT</p>
            <h2>
              Bring the right context
              <br />
              to every conversation.
            </h2>
            <p>
              From a first update to the final decision, keep the work and
              discussion together.
            </p>
          </div>
          <div className="feature-row">
            <div>
              <span className="feature-index">RECORD</span>
              <h3>Record on your schedule.</h3>
              <p>
                Capture your camera or share your screen directly from a thread.
                Explain the details once and let teammates watch when it suits
                them.
              </p>
            </div>
            <div className="feature-visual record-demo">
              <span className="demo-kicker">NEW VIDEO UPDATE · EXAMPLE</span>
              <div className="record-frame">
                <CameraIcon />
                <b>Choose what to capture</b>
              </div>
              <div className="record-options">
                <div>
                  <CameraIcon /> Camera
                </div>
                <div>
                  <span>▣</span> Screen
                </div>
              </div>
            </div>
          </div>
          <div className="feature-row reverse">
            <div>
              <span className="feature-index">UNDERSTAND</span>
              <h3>Get the context without watching everything.</h3>
              <p>
                Read a generated summary, explore the transcript, or ask Sync
                Intelligence questions about the discussion.
              </p>
            </div>
            <div className="feature-visual summary-demo">
              <div className="demo-kicker">AI SUMMARY · EXAMPLE</div>
              <h4>Decisions from the API review</h4>
              <p>
                Use a shared client for requests and centralize the handling of
                authentication errors.
              </p>
              <div className="demo-divider" />
              <b>Action items</b>
              <p>
                ✓ &nbsp; Validate response schemas
                <br />✓ &nbsp; Document retry behavior
              </p>
              <div className="demo-divider" />
              <small>Transcript excerpt</small>
              <p>“Let's keep error handling consistent across the app…”</p>
            </div>
          </div>
          <div className="feature-row">
            <div>
              <span className="feature-index">DISCUSS</span>
              <h3>Keep conversations connected.</h3>
              <p>
                Reply with a video or add a comment under a specific update.
                Keep the questions and decisions where they belong.
              </p>
            </div>
            <div className="feature-visual discussion-demo">
              <span className="demo-kicker">THREAD DISCUSSION · EXAMPLE</span>
              <div className="preview-person">
                <Avatar name="Maya" />
                <div>
                  <b>Maya Chen</b>
                  <small>API integration walkthrough</small>
                </div>
                <CameraIcon />
              </div>
              <div className="nested-demo">
                <div className="preview-person">
                  <Avatar name="Jordan" />
                  <div>
                    <b>Jordan Lee</b>
                    <p>Can we share the client for the dashboard?</p>
                  </div>
                </div>
                <div className="preview-person">
                  <Avatar name="Maya" />
                  <div>
                    <b>Maya Chen</b>
                    <p>Yes — I'll include that in the next update.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="feature-row reverse">
            <div>
              <span className="feature-index">ORGANIZE</span>
              <h3>Your team's shared context.</h3>
              <p>
                Find conversations by title or transcript, organize discussions
                into workspaces and manage who can participate.
              </p>
            </div>
            <div className="feature-visual">
              <span className="demo-kicker">ENGINEERING · EXAMPLE</span>
              <div className="demo-search">
                <SearchIcon /> Search discussions
              </div>
              <div className="demo-thread">
                <b>API integration</b>
                <Status status="Open" />
              </div>
              <div className="demo-thread">
                <b>Release checklist</b>
                <Status status="Closed" />
              </div>
              <div className="demo-thread">
                <UsersIcon />
                <b>Workspace members</b>
                <span>Manage access</span>
              </div>
            </div>
          </div>
        </section>
        <section id="how-it-works" className="workflow">
          <div className="marketing-container">
            <div className="section-intro">
              <p className="eyebrow">HOW IT WORKS</p>
              <h2>From update to alignment.</h2>
            </div>
            <div className="workflow-steps">
              {[
                [
                  "01",
                  "Create a thread",
                  "Give your discussion a title and agenda.",
                ],
                [
                  "02",
                  "Record and share",
                  "Capture the context your team needs.",
                ],
                [
                  "03",
                  "Review and respond",
                  "Read summaries and reply when ready.",
                ],
              ].map(([n, t, d]) => (
                <div key={n}>
                  <span>{n}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="marketing-container closing">
          <div>
            <h2>
              Less scheduling.
              <br />
              More progress.
            </h2>
            <p>Your next discussion can start here.</p>
          </div>
          <Link to="/login?mode=register" className="button primary-button">
            Get started <span>↗</span>
          </Link>
        </section>
      </main>
      <footer className="marketing-footer">
        <div className="marketing-container footer-inner">
          <Brand />
          <span>Built by Vineet Kumar</span>
          <div>
            <a href="#product">Product</a>
            <a href={repo}>GitHub ↗</a>
            <a href="mailto:vineet765245@gmail.com">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
