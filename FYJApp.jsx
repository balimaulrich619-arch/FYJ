import { useState, useEffect } from "react";

export default function FYJApp() {
  const [user, setUser] = useState(null);
  const [userType, setUserType] = useState("jobseeker");
  const [jobs, setJobs] = useState([]);

  const [authForm, setAuthForm] = useState({ email: "", password: "" });

  const [newJob, setNewJob] = useState({
    title: "",
    description: "",
    type: "Temps plein",
    contact: "",
  });

  // Charger les données localement
  useEffect(() => {
    const savedJobs = JSON.parse(localStorage.getItem("jobs")) || [];
    setJobs(savedJobs);
  }, []);

  // Sauvegarder les offres
  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  const handleLogin = () => {
    if (!authForm.email) return;
    setUser({ email: authForm.email });
  };

  const handleLogout = () => {
    setUser(null);
  };

  const handleAddJob = () => {
    if (!newJob.title || !newJob.contact) return;
    setJobs([...jobs, { ...newJob, id: Date.now() }]);
    setNewJob({ title: "", description: "", type: "Temps plein", contact: "" });
  };

  if (!user) {
    return (
      <div className="p-6 max-w-md mx-auto">
        <h1 className="text-2xl font-bold mb-4">FYJ - Connexion</h1>

        <input
          type="email"
          placeholder="Email"
          className="border p-2 w-full mb-2"
          onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Mot de passe"
          className="border p-2 w-full mb-2"
          onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
        />

        <button
          onClick={handleLogin}
          className="bg-black text-white px-4 py-2 rounded-xl w-full"
        >
          Se connecter
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">FYJ</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Déconnexion
        </button>
      </div>

      {/* Choix utilisateur */}
      <div className="mb-6">
        <label className="mr-4 font-semibold">Je suis :</label>
        <select
          value={userType}
          onChange={(e) => setUserType(e.target.value)}
          className="border p-2"
        >
          <option value="jobseeker">Chercheur d'emploi</option>
          <option value="employer">Employeur</option>
        </select>
      </div>

      {/* Formulaire employeur */}
      {userType === "employer" && (
        <div className="mb-8 border p-4 rounded-2xl shadow">
          <h2 className="text-xl font-semibold mb-2">Publier une offre</h2>

          <input
            type="text"
            placeholder="Titre du poste"
            className="border p-2 w-full mb-2"
            value={newJob.title}
            onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
          />

          <textarea
            placeholder="Description"
            className="border p-2 w-full mb-2"
            value={newJob.description}
            onChange={(e) => setNewJob({ ...newJob, description: e.target.value })}
          />

          <select
            className="border p-2 w-full mb-2"
            value={newJob.type}
            onChange={(e) => setNewJob({ ...newJob, type: e.target.value })}
          >
            <option>Temps plein</option>
            <option>Temps partiel</option>
          </select>

          <input
            type="text"
            placeholder="Numéro WhatsApp"
            className="border p-2 w-full mb-2"
            value={newJob.contact}
            onChange={(e) => setNewJob({ ...newJob, contact: e.target.value })}
          />

          <button
            onClick={handleAddJob}
            className="bg-black text-white px-4 py-2 rounded-xl"
          >
            Publier
          </button>
        </div>
      )}

      {/* Liste des offres */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Offres disponibles</h2>

        {jobs.map((job) => (
          <div key={job.id} className="border p-4 mb-4 rounded-2xl shadow">
            <h3 className="text-lg font-bold">{job.title}</h3>
            <p className="text-sm text-gray-600">{job.type}</p>
            <p className="my-2">{job.description}</p>

            <a
              href={`https://wa.me/${job.contact}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 text-white px-4 py-2 rounded-xl"
            >
              Postuler via WhatsApp
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
