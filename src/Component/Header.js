import "./Header.css";

export default function HospitalHeader({ receptionistName = "Alex Morgan" }) {
  return (
    <header className="reception-header">
      <a className="reception-brand" href="#dashboard" aria-label="CarePoint dashboard">
        <span className="reception-brand__mark" aria-hidden="true">✚</span>
        <span>CarePoint<small>HOSPITAL</small></span>
      </a>

      <div className="reception-heading">
        <h1>Reception desk</h1>
        <p>Manage patients and appointments</p>
      </div>

      <div className="reception-tools">
        <label className="reception-search">
          <span aria-hidden="true">⌕</span>
          <input type="search" placeholder="Search patients…" aria-label="Search patients" />
          <kbd>⌘ K</kbd>
        </label>
        <a className="reception-appointments" href="#appointments">Appointments</a>
        <button className="reception-icon-button" type="button" aria-label="Notifications">
          <span aria-hidden="true">♧</span><i />
        </button>
        <button className="reception-profile" type="button" aria-label={`Receptionist profile: ${receptionistName}`}>
          <span className="reception-avatar" aria-hidden="true">{receptionistName.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase()}</span>
          <span className="reception-profile__text"><strong>{receptionistName}</strong><small>Receptionist</small></span>
          <span className="reception-profile__chevron" aria-hidden="true">⌄</span>
        </button>
      </div>
    </header>
  );
}
