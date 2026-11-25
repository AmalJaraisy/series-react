import Header from "./components/Header";
import SeriesCard from "./components/SeriesCard";


function App() {
  return (
    <>
  <h1>SeriesHub</h1>
  
  <Header/>
  <SeriesCard
    title="Code Red"
    genre="Thriller"
    startYear={2020}
    creator="Noam Shalev"
    ended={true}
    nextYear={undefined}
    seasons={[1, 2, 3]}
              />
    </>
);

}

export default App;