import './App.css';
import Featured from './Components/Featured.jsx';
import Header from './Components/Header';
import Hero from './Components/Hero2.jsx';
import OrderProcess from './Components/OrderProcess.jsx';
import About from './Components/About.jsx';
import { Toaster } from 'react-hot-toast';

function App() {

  return (
      <>
        <Header/>
          <Hero/>

          <Featured/>
          <About/>
          <OrderProcess/>
          <Toaster position="top-center"/>
    </>
  )
}

export default App
