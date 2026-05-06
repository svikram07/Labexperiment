import React, { useState, useEffect, createContext, useContext } from "react";
import "./App.css";

// Create Context
const UserContext = createContext();

function Dashboard() {
  const { username, theme, toggleTheme } = useContext(UserContext);

  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const [count, setCount] = useState(0);
  const [temperature, setTemperature] = useState(28);

  // Real-time clock update
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
      setTemperature((prev) => prev + (Math.random() > 0.5 ? 1 : -1));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className={`dashboard ${theme}`}>
      <h1>Dynamic Dashboard</h1>
      <h2>Welcome, {username}!</h2>

      <div className="card-container">
        <div className="card">
          <h3>Current Time</h3>
          <p>{time}</p>
        </div>

        <div className="card">
          <h3>Visitors Count</h3>
          <p>{count}</p>
          <button onClick={() => setCount(count + 1)}>Increase</button>
        </div>

        <div className="card">
          <h3>Temperature</h3>
          <p>{temperature}°C</p>
        </div>

        <div className="card">
          <h3>User Settings</h3>
          <p>Theme: {theme}</p>
          <button onClick={toggleTheme}>Toggle Theme</button>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState("light");
  const [username] = useState("Vichu");

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <UserContext.Provider value={{ username, theme, toggleTheme }}>
      <Dashboard />
    </UserContext.Provider>
  );
}

export default App;