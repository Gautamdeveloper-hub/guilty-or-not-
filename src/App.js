import React from 'react';
import { Routes, Route } from 'react-router-dom';
import './Service/App.css';


// Components
import Header from './layout/Header';
import Footer from './layout/Footer';
import Home from './Home';

/*Login section*/
import Register from './Login button/Register';
import Login from './Login button/Login';

function App() {
  return (
    <div className="voting-App">
      <Header />
      <main>
        <Routes>
       <Route path="/Register" element={<Register/>}/>
          <Route path="/Login" element ={<Login/>}/>
          <Route path="/Home" element ={<Home/>}/>
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;



