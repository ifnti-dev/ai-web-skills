export const mockCliniData = {
  patientsDuJour: [
    { id: 1, nom: "Marie Durand", age: 72, sexe: "F" },
    { id: 2, nom: "Jean-Pierre Moreau", age: 45, sexe: "M" },
    { id: 3, nom: "Sophie Lambert", age: 68, sexe: "F" },
    { id: 4, nom: "Michel Debaux", age: 78, sexe: "M" },
    { id: 5, nom: "Claire Leroy", age: 62, sexe: "F" },
    { id: 6, nom: "Pierre Martin", age: 84, sexe: "M" },
    { id: 7, nom: "Nathalie Petit", age: 55, sexe: "F" },
  ],
  consultationCourante: {
    patientSelectionne: 1,
    constantesVitales: {
      tension: "135/85",
      pouls: "78 bpm",
      temperature: "36.8°C",
      spo2: "98%",
    },
    allergiesCritiques: ["Pénicilline"],
    antecedents: [
      { date: "15/01/2025", motif: "Rdv de suivi thyroïde" },
    ],
  },
  specialitesDisponibles: ["Généraliste", "Cardiologue", "Chirurgien", "Dermatologie"],
  creneauxDisponibles: [
    { heure: "14h00", disponible: true },
    { heure: "15h00", disponible: true },
    { heure: "16h00", disponible: false },
    { heure: "17h00", disponible: true },
  ],
  rdvPris: null,
  dossierSantéMobile: {
    ordonnancesEnCours: [
      { id: 1, medicament: "Lévothyrox 100µg", posologie: "1 comprimé le matin" },
    ],
    resultatsExamensRecens: [
      { id: 1, type: "Hémogramme", resultat: "Normal" },
    ],
    prochainRdv: { date: "15/04/2025", motif: "Rdv de suivi thyroïde" },
  },
}