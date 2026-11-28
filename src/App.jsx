import { platform, series } from "./data/series.js";
import Header from "./components/Header.jsx";
import SeriesList from "./components/SeriesList.jsx";
import { useState } from "react";

function App() {
  const [onlyRunning, setOnlyRunning] = useState(false);
const [sortByYear, setSortByYear] = useState(false);
      let displayedSeries = [...series];

    if (onlyRunning) {
      displayedSeries = displayedSeries.filter(
        (item) => item.ended === false
      );
    }

    if (sortByYear) {
      displayedSeries.sort(
        (a, b) => a.startYear - b.startYear
      );
    }
  return (
    
    <div>
      <Header platform={platform} count={series.length} />

      <main className="page">
        <div className="toolbar">
          <button
            className={onlyRunning ? "btn btn--active" : "btn"}
            onClick={() => setOnlyRunning(!onlyRunning)}
          >
            רק סדרות משודרות
          </button>

          <button
            className={sortByYear ? "btn btn--active" : "btn"}
            onClick={() => setSortByYear(!sortByYear)}
          >
            מיון לפי שנה
          </button>
        </div>
        <h2 className="page__title">
          הסדרות ({displayedSeries.length})
        </h2>

        <SeriesList series={displayedSeries} />
      </main>
    </div>
    
  );
}

export default App;
