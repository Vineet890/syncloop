import { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  Tooltip,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { apiFetch } from "../utils/api";
import { EmptyState, ErrorNotice } from "../components/ui/Design";
import {
  ThreadComposer,
  ThreadList,
} from "../components/meeting/ThreadOverview";

function WorkspaceDashboard({ workspace }) {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(null);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState("");
  useEffect(() => {
    let live = true;
    Promise.all([
      apiFetch("/api/meetings?workspaceId=" + workspace._id),
      apiFetch("/api/analytics/" + workspace._id),
    ])
      .then(async ([meetings, analytics]) => {
        if (!meetings.ok || !analytics.ok)
          throw new Error("Could not load workspace activity.");
        return {
          meetings: await meetings.json(),
          analytics: await analytics.json(),
        };
      })
      .then((d) => {
        if (live) setData(d);
      })
      .catch((e) => {
        if (live) setError(e.message);
      });
    return () => {
      live = false;
    };
  }, [workspace._id, attempt]);
  async function search(e) {
    e.preventDefault();
    setSearchError("");
    if (!query.trim()) {
      setResults(null);
      return;
    }
    setSearching(true);
    try {
      const r = await apiFetch(
        "/api/search?workspaceId=" +
          workspace._id +
          "&q=" +
          encodeURIComponent(query.trim()),
      );
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || "Search failed.");
      setResults(d);
    } catch (e) {
      setSearchError(e.message);
    } finally {
      setSearching(false);
    }
  }
  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">{workspace.name}</p>
          <h1>Analytics &amp; search</h1>
          <p>Review discussions and find specific context in your workspace.</p>
        </div>
        {workspace.ownerId === user.id && (
          <a href="#new-thread" className="button primary-button">
            + New thread
          </a>
        )}
      </div>
      <form className="search-form" onSubmit={search}>
        <input
          className="field"
          aria-label="Search discussions"
          placeholder="Search titles, agendas and transcripts"
          value={query}
          maxLength={200}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="button primary-button" disabled={searching}>
          {searching ? "Searching…" : "Search"}
        </button>
        {results !== null && (
          <button
            type="button"
            className="button secondary-button"
            onClick={() => {
              setQuery("");
              setResults(null);
              setSearchError("");
            }}
          >
            Clear
          </button>
        )}
      </form>
      {searchError && <ErrorNotice>{searchError}</ErrorNotice>}
      {results !== null ? (
        <section className="section-block">
          <h2 className="section-title">Search results · {results.length}</h2>
          <ThreadList meetings={results} emptyTitle="No matching discussions" />
        </section>
      ) : error ? (
        <div className="section-block">
          <ErrorNotice
            retry={() => {
              setError("");
              setAttempt((v) => v + 1);
            }}
          >
            {error}
          </ErrorNotice>
        </div>
      ) : !data ? (
        <div className="busy-state section-block" role="status">
          Loading analytics…
        </div>
      ) : (
        <>
          <div className="metric-strip">
            {[
              ["Open threads", data.analytics.activeThreads],
              ["Closed discussions", data.analytics.resolvedDiscussions],
              ["Video updates", data.analytics.totalVideos],
            ].map(([label, value]) => (
              <div key={label}>
                <span>{label}</span>
                <b>{value}</b>
              </div>
            ))}
          </div>
          <section className="panel">
            <h2>Most active discussions</h2>
            <p className="section-copy mb-5">
              Number of video updates and comments per open thread.
            </p>
            {data.analytics.chartData?.length ? (
              <div
                style={{
                  height: Math.max(
                    120,
                    data.analytics.chartData.length * 48 + 40,
                  ),
                  width: "100%",
                }}
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={data.analytics.chartData}
                    layout="vertical"
                    margin={{ left: 4, right: 12 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="hsl(var(--border))"
                      horizontal={false}
                    />
                    <XAxis
                      type="number"
                      allowDecimals={false}
                      tick={{
                        fill: "hsl(var(--muted-foreground))",
                        fontSize: 11,
                      }}
                    />
                    <YAxis
                      type="category"
                      dataKey="name"
                      width={105}
                      tick={{
                        fill: "hsl(var(--muted-foreground))",
                        fontSize: 11,
                      }}
                    />
                    <Tooltip
                      contentStyle={{
                        background: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        color: "hsl(var(--foreground))",
                      }}
                    />
                    <Bar
                      dataKey="engagement"
                      maxBarSize={24}
                      isAnimationActive={false}
                      name="Updates and comments"
                      fill="hsl(var(--primary))"
                      radius={[0, 4, 4, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <EmptyState title="No activity yet">
                When your team creates discussions, activity will appear here.
              </EmptyState>
            )}
          </section>
          <section className="section-block">
            <h2 className="section-title">Open discussions</h2>
            <ThreadList
              meetings={data.meetings.filter((m) => m.status === "Open")}
              emptyTitle="No open discussions"
            />
          </section>
          <section className="section-block">
            <h2 className="section-title">Closed discussions</h2>
            <ThreadList
              meetings={data.meetings.filter((m) => m.status === "Closed")}
              emptyTitle="No closed discussions"
            />
          </section>
        </>
      )}
      {workspace.ownerId === user.id && (
        <div className="section-block">
          <ThreadComposer workspace={workspace} />
        </div>
      )}
    </div>
  );
}
export default function Dashboard({ activeWorkspace }) {
  return activeWorkspace ? (
    <WorkspaceDashboard key={activeWorkspace._id} workspace={activeWorkspace} />
  ) : (
    <div className="page">
      <EmptyState title="Select a workspace">
        Choose a workspace in the navigation to explore analytics.
      </EmptyState>
    </div>
  );
}
