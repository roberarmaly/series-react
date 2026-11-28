import { platform, series } from "./data/series.js";
import Header from "./components/Header.jsx";
import SeriesCard from "./components/SeriesCard.jsx";

function App() {
  return (
    <div>
      <Header platform={platform} count={series.length} />

      <SeriesCard
        title={series[2].title}
        genre={series[2].genre}
        startYear={series[2].startYear}
        creator={series[2].creator.name}
        ended={series[2].ended}
        nextYear={series[2].nextSeason?.year}
        seasons={series[2].seasons}
      />
    </div>
  );
}
export default App;