import './App.css';
import Header from './Components/Header';
import MetroCities from './Components/MetroCities';
import SearchCities from './Components/SearchCities';
import Rights from './Components/Rights';

const App = () => {
  return (
    <>
      <Header />
      <SearchCities />
      <MetroCities />
      <Rights />
    </>
  )
}

export default App