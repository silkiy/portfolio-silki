"use client";

import { useEffect, useState } from "react";

type GithubEvent = {
  id: string;
  repo: string;
  repoUrl: string;
  action: string;
  createdAt: string;
};
type FeedState = {
  status: "idle" | "loading" | "ready" | "error";
  events: GithubEvent[];
};

export default function Activity() {
  const [requested, setRequested] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [feed, setFeed] = useState<FeedState>({ status: "idle", events: [] });

  useEffect(() => {
    if (!requested) return;
    const controller = new AbortController();
    setFeed({ status: "loading", events: [] });
    fetch("/api/github-events", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("GitHub activity unavailable");
        const body = await response.json();
        if (!body.success || !Array.isArray(body.events))
          throw new Error("GitHub activity unavailable");
        setFeed({ status: "ready", events: body.events.slice(0, 5) });
      })
      .catch(() => {
        if (!controller.signal.aborted)
          setFeed({ status: "error", events: [] });
      });
    return () => controller.abort();
  }, [requested, attempt]);

  return (
    <details
      id="telemetry"
      className="disclosure"
      onToggle={(event) => {
        if (event.currentTarget.open) setRequested(true);
      }}
    >
      <summary>
        <span>Recent GitHub activity</span>
        <span className="disclosure-sign" aria-hidden="true" />
      </summary>
      <noscript>
        <p className="no-script-help">
          Public activity is available on GitHub.{" "}
          <a
            href="https://github.com/silkiy"
            target="_blank"
            rel="noopener noreferrer"
          >
            View my repositories ↗
          </a>
        </p>
      </noscript>
      <div
        className="activity-feed"
        aria-live="polite"
        aria-busy={feed.status === "loading"}
      >
        {(feed.status === "idle" || feed.status === "loading") && (
          <p>Loading public activity from GitHub…</p>
        )}
        {feed.status === "error" && (
          <div>
            <p>GitHub activity could not be loaded.</p>
            <button
              className="text-link"
              type="button"
              onClick={() => setAttempt(attempt + 1)}
            >
              Try again
            </button>
            <a
              className="text-link"
              href="https://github.com/silkiy"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit my GitHub profile ↗
            </a>
          </div>
        )}
        {feed.status === "ready" && feed.events.length === 0 && (
          <p>
            No recent public activity to show.{" "}
            <a
              className="text-link"
              href="https://github.com/silkiy"
              target="_blank"
              rel="noopener noreferrer"
            >
              View repositories on GitHub ↗
            </a>
          </p>
        )}
        {feed.status === "ready" &&
          feed.events.map((event) => (
            <a
              className="activity-row"
              href={
                event.repoUrl.startsWith("https://github.com/")
                  ? event.repoUrl
                  : "https://github.com/silkiy"
              }
              key={event.id}
              target="_blank"
              rel="noopener noreferrer"
            >
              <strong>{event.repo}</strong>
              <span>{event.action}</span>
              <time dateTime={event.createdAt}>
                {new Date(event.createdAt).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </time>
            </a>
          ))}
      </div>
    </details>
  );
}
