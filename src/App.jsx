

import React, { useState } from "react";
 
// Liste des leçons du chapitre 1 (déjà terminé)//
const lecons = [
  "Nombres complexes",
  "Trigonométrie",
  "Géométrie",
  "Parallélisme",
  "Vecteurs",
];
 
const styles = {
  page: {
    minHeight: "100vh",
    background: "#101426",
    color: "#F3F1EA",
    fontFamily: "sans-serif",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  },
  card: {
    background: "#1A1F3A",
    borderRadius: "14px",
    padding: "30px",
    width: "100%",
    maxWidth: "380px",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "14px",
    borderRadius: "8px",
    border: "1px solid #333",
    background: "#101426",
    color: "#fff",
  },
  button: {
    width: "100%",
    padding: "12px",
    background: "#E3B23C",
    color: "#101426",
    fontWeight: "bold",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  statBox: {
    flex: 1,
    background: "#1A1F3A",
    borderRadius: "10px",
    padding: "16px",
    textAlign: "center",
  },
  lessonRow: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px 0",
    borderBottom: "1px solid #2A2F52",
  },
};
 
/ Page de connexion  */
function LoginPage({ onLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
 
  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2>Bienvenue</h2>
        <p>Connecte-toi pour voir ton avancement</p>
 
        <input
          style={styles.input}
          placeholder="Nom complet"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          style={styles.input}
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
 
        <button
          style={styles.button}
          onClick={() => name && email && onLogin(name)}
        >
          Se connecter
        </button>
      </div>
    </div>
  );
}
 
//  Dashboard 
function Dashboard({ userName }) {
  const totalChapitres = 5;
  const chapitresTermines = 1;
  const leconsTermineesCetteSemaine = 5;
 
  return (
    <div style={styles.page}>
      <div style={{ ...styles.card, maxWidth: "600px" }}>
        <h2>Bonjour {userName}</h2>
        <p>Voici ton avancement de la semaine</p>
 
        {/* Statistiques */}
        <div style={{ display: "flex", gap: "10px", margin: "20px 0" }}>
          <div style={styles.statBox}>
            <div style={{ fontSize: "24px", color: "#E3B23C" }}>
              {chapitresTermines}/{totalChapitres}
            </div>
            <div>Chapitres</div>
          </div>
          <div style={styles.statBox}>
            <div style={{ fontSize: "24px", color: "#3FC7B0" }}>
              {leconsTermineesCetteSemaine}
            </div>
            <div>Leçons faites</div>
          </div>
        </div>
 
        {/* Détail du chapitre 1 */}
        <h3>Chapitre 1 (terminé)</h3>
        {lecons.map((lecon, index) => (
          <div key={index} style={styles.lessonRow}>
            <span>Leçon {index + 1} : {lecon}</span>
            <span>✅</span>
          </div>
        ))}
      </div>
    </div>
  );
}
 
//  Application principale 
export default function App() {
  const [user, setUser] = useState(null);
 
  if (!user) {
    return <LoginPage onLogin={setUser} />;
  }
  return <Dashboard userName={user} />;
}
 