const availableDoctors = [
  { name: "Dr. SAFIU ABDULSAMAD", badge: "WAC-LIFE-CARE-DR-0293" },
  { name: "Dr. OLANIYI AYOMIDE", badge: "WAC-LIFE-CARE-DR-0294" },
  { name: "Dr. TOMI-AFOLABI FAITHFULNESS", badge: "WAC-LIFE-CARE-DR-0295" },
  { name: "NURSE. BASSEY", badge: "WAC-LIFE-CARE-DR-0296" },
  { name: "NURSE.OBIM ", badge: "WAC-LIFE-CARE-DR-0297" }
];

const offlineDoctors = [
  { name: "Dr. AGBABIAKA", badge: "WAC-LIFE-CARE-DR-0298" },
  { name: "Dr. JUDAH", badge: "WAC-LIFE-CARE-DR-0299" }
];

function Report () {
  return (
    <main className="dash">
      <strong className="title">DOCTOR AVAILABILITY</strong>
      <p className="welcome">Current doctor availability.</p>

      <div className="stats">
        <section className="stat stat-primary">
          <div>
            <strong className="value">{availableDoctors.length}</strong>
            <p className="label">Available Doctors</p>
          </div>
        </section>
        <section className="stat">
          <div>
            <strong className="value">{offlineDoctors.length}</strong>
            <p className="label">Offline Doctors</p>
          </div>
        </section>
      </div>

      <div className="doctor-groups">
        <section className="doctor-group">
          <h2>Available Doctors</h2>
          <ul>
            {availableDoctors.map((doctor) => (
              <li className="doctor-card" key={doctor.badge}>
                <div>
                  <h3>{doctor.name}</h3>
                  <p>Badge: {doctor.badge}</p>
                </div>
                <span className="badge available">Available</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="doctor-group">
          <h2>Offline Doctors</h2>
          <ul>
            {offlineDoctors.map((doctor) => (
              <li className="doctor-card" key={doctor.badge}>
                <div>
                  <h3>{doctor.name}</h3>
                  <p>Badge: {doctor.badge}</p>
                </div>
                <span className="badge offline">Offline</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  )
}

export default Report