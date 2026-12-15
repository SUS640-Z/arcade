import Main from './components/Main'
import Header from './components/Header'
import {useEffect,useState } from 'react';





function App() {
  const [videojuegos, setVideojuegos] = useState([])
    
  return (
    <>
      <Header titulo="Novato Arcade" estado="En linea"></Header>
      <Main videojuegos={videojuegos} setVideojuegos={setVideojuegos} />
    </>
  );
}

export default App;
