import { useState, useEffect, useRef, useCallback } from 'react';
import './PomodoroTimer.css';

const TOTAL_SECONDS = 25 * 60;

function PomodoroTimer() {
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  const stop = useCallback(() => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    setIsRunning(false);
  }, []);

  useEffect(() => {
    if (isRunning && secondsLeft > 0) {
      intervalRef.current = setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning, secondsLeft === 0]);

  useEffect(() => {
    if (secondsLeft === 0 && isRunning) {
      stop();
    }
  }, [secondsLeft, isRunning, stop]);

  const handleStartPause = () => {
    if (secondsLeft === 0) return;
    setIsRunning((prev) => !prev);
  };

  const handleReset = () => {
    stop();
    setSecondsLeft(TOTAL_SECONDS);
  };

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const seconds = String(secondsLeft % 60).padStart(2, '0');

  const progress = 1 - secondsLeft / TOTAL_SECONDS;
  const radius = 140;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <div className="pomodoro">
      <h1 className="pomodoro__title">Pomodoro Timer</h1>

      <div className="pomodoro__clock">
        <svg className="pomodoro__ring" viewBox="0 0 320 320">
          <circle
            className="pomodoro__ring-bg"
            cx="160"
            cy="160"
            r={radius}
          />
          <circle
            className="pomodoro__ring-progress"
            cx="160"
            cy="160"
            r={radius}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
          />
        </svg>
        <div className="pomodoro__time">
          {minutes}:{seconds}
        </div>
      </div>

      <div className="pomodoro__controls">
        <button
          className={`pomodoro__btn pomodoro__btn--primary ${isRunning ? 'pomodoro__btn--active' : ''}`}
          onClick={handleStartPause}
          disabled={secondsLeft === 0}
        >
          {isRunning ? 'Pause' : 'Start'}
        </button>
        <button
          className="pomodoro__btn pomodoro__btn--secondary"
          onClick={handleReset}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default PomodoroTimer;
