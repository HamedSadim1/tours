/**
 * Hoofdcomponent van de Tours applicatie.
 * Beheert de algemene state en rendering van de app.
 * Gebruikt de useTours hook voor tours logica.
 */
import "./App.css";
import { Loading } from "./components/Loading";
import Tours from "./components/Tours";
import { useTours } from "./hooks/useTours";

function App() {
  const { loading, tours, removeTour, refreshTours } = useTours();

  // Toon loading scherm tijdens initiële data laden
  if (loading) {
    return (
      <main>
        <Loading />
      </main>
    );
  }

  // Toon refresh optie als alle tours zijn verwijderd
  if (tours.length === 0) {
    return (
      <main>
        <div className="title">
          <h1>No Tours Left</h1>
          <button className="btn" onClick={refreshTours}>
            Refresh
          </button>
        </div>
      </main>
    );
  }

  // Toon de lijst met tours
  return (
    <main>
      <Tours tours={tours} removeTour={removeTour} />
    </main>
  );
}

export default App;
