import { Routes, Route } from "react-router-dom";
import "./App.css";
import styles from "./App.module.css";
import Header from "./components/Header";
import Navigation from "./components/Navigation";
import ThemeToggle from "./components/ThemeToggle";
import ToastContainer from "./components/Toast";
import HomePage from "./pages/HomePage";
import PokemonDetailPage from "./pages/PokemonDetailPage";
import AboutPage from "./pages/AboutPage";
import MyTeamPage from "./pages/MyTeamPage";
import EditTeamPage from "./pages/EditTeamPage";
import { TeamProvider } from "./contexts/TeamContext";

function App() {
  return (
    <TeamProvider>
      <Header title="Pokédex" />
      <Navigation />
      <div className={styles.container}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/pokemon/:name" element={<PokemonDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/my-team" element={<MyTeamPage />} />
          <Route path="/edit-team/:id" element={<EditTeamPage />} />
        </Routes>
      </div>
      <ThemeToggle />
      <ToastContainer />
    </TeamProvider>
  );
}

export default App;
