import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import axios from "axios";
import { SERVER_URL } from "../../config";
import "./ServerStatus.css";

// Free hosting can take about a minute to wake up
const MAX_WAIT = 90; // seconds
const RETRY_DELAY = 3000; // ms

const ServerStatus = ({ onChange }) => {
  const [state, setState] = useState("connecting");
  const [seconds, setSeconds] = useState(0);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    onChange(state);
  }, [state, onChange]);

  useEffect(() => {
    const controller = new AbortController();
    const start = Date.now();
    let retryTimer;

    setState("connecting");
    setSeconds(0);

    const clock = setInterval(() => {
      setSeconds(Math.floor((Date.now() - start) / 1000));
    }, 1000);

    const check = async () => {
      const remaining = MAX_WAIT * 1000 - (Date.now() - start);
      try {
        const response = await axios.get(`${SERVER_URL}/status`, {
          signal: controller.signal,
          timeout: Math.max(remaining, 1000),
        });
        if (response.data.server !== "active") throw new Error("Server not active");
        clearInterval(clock);
        setState("connected");
      } catch (error) {
        if (controller.signal.aborted) return;
        // Keep trying until the time limit, then give up
        if (Date.now() - start + RETRY_DELAY < MAX_WAIT * 1000) {
          retryTimer = setTimeout(check, RETRY_DELAY);
        } else {
          clearInterval(clock);
          setState("failed");
        }
      }
    };

    check();
    return () => {
      controller.abort();
      clearInterval(clock);
      clearTimeout(retryTimer);
    };
  }, [attempt]);

  const slow = seconds >= 5;
  const title = {
    connecting: slow ? "Waking up the server…" : "Connecting to server…",
    connected: "Server connected",
    failed: "Connection failed",
  }[state];

  return (
    <div className="status_box">
      <div className="status_wrapper">
        <div className={`status_icon ${state}`} aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <p className="status_text" role="status">{title}</p>
      </div>

      {state === "connecting" && slow && (
        <>
          <p className="status_hint">
            The free server sleeps when idle. This can take up to a minute, please stay on this page.
          </p>
          <progress className="status_progress" max={MAX_WAIT} value={seconds} aria-label="Waiting time" />
          <p className="status_hint">{seconds}s elapsed</p>
        </>
      )}

      {state === "failed" && (
        <>
          <p className="status_hint">Could not reach the server. Check your internet and try again.</p>
          <button type="button" className="retry_btn" onClick={() => setAttempt((n) => n + 1)}>
            Try again
          </button>
        </>
      )}
    </div>
  );
};

ServerStatus.propTypes = {
  onChange: PropTypes.func.isRequired,
};

export default ServerStatus;
