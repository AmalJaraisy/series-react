import Header from "./components/Header.jsx";
import SeriesList from "./components/SeriesList.jsx";
import { platform, series } from "./data/series.js";
import { useState } from "react";

function App() {
  const [runningOnly, setRunningOnly] = useState(false);
  const [sortByYear, setSortByYear] = useState(false);
  const [savedIds, setSavedIds] = useState([]);


  function toggleSaved(id) {
  setSavedIds((previous) =>
    previous.includes(id)
      ? previous.filter((savedId) => savedId !== id)
      : [...previous, id]
  );
}
const matchingSeries = runningOnly
  ? series.filter((item) => item.ended === false)
  : series;

const displayedSeries = sortByYear
  ? [...matchingSeries].sort((a, b) => a.startYear - b.startYear)
  : matchingSeries;
  return (
    <>
  <h1>SeriesHub</h1>
  
  <Header/>
  <main className="page">
  <div className="toolbar">
    <button
      className={runningOnly ? "btn btn--active" : "btn"}
      onClick={() => setRunningOnly((previous) => !previous)}
    >
      רק סדרות משודרות
    </button>

    <button
      className={sortByYear ? "btn btn--active" : "btn"}
      onClick={() => setSortByYear((previous) => !previous)}
    >
      מיון לפי שנה
    </button>
  </div>

  <h2 className="page__title">הסדרות ({displayedSeries.length})</h2>
  <SeriesList series={displayedSeries} />
</main>
    </>
);

}

export default App;