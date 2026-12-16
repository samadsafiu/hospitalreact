import "./Settings.css";

function Settings({ theme, onThemeChange }) {
  return (
    <main className="settings">
      <header className="settings-head">
        <h1>Settings</h1>
        <p>Manage application settings.</p>
      </header>

      <section className="settings-card" aria-labelledby="appearance">
        <div>
          <h2 id="appearance">Appearance</h2>
          <p>Choose the background and color theme for Lifecare.</p>
        </div>
        <div className="theme-options" role="group" aria-label="Color theme">
          <button
            type="button"
            aria-pressed={theme === "light"}
            className={theme === "light" ? "selected" : ""}
            onClick={() => onThemeChange("light")}
          >
            White mode
          </button>
          <button
            type="button"
            aria-pressed={theme === "dark"}
            className={theme === "dark" ? "selected" : ""}
            onClick={() => onThemeChange("dark")}
          >
            Dark mode
          </button>
        </div>
        <p className="theme-status" role="status">
          {theme === "dark" ? "Dark mode is on." : "White mode is on."}
        </p>
      </section>
    </main>
  )
}

export default Settings