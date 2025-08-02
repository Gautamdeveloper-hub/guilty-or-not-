
import React, { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import './Service/App.css';
import { useNavigate } from 'react-router-dom';

// Pages
import Box1 from './components/Box1';
import Box2 from './components/Box2';
import Box3 from './components/Box3';
import Box4 from './components/Box4';

// Components
import NavCard from './components/Navcard';

function Demopage() {
  const modules = [
    {
      path: '/Box1',
      title: '1. Is Group Work Just Free Labor?',
      description: 'Group projects are exhausting. One person does all the work while others slack off.',
      emo: '❤️🤣😘🔥😂 +6'
    },
    {
      path: '/Box2',
      title: '2. Monarchy or Democracy?',
      description: 'Over 100,000 protested for a king. Were they right or wrong?',
      emo: '❤️🤣😘🔥😂 +6'
    },
    {
      path: '/Box3',
      title: '3. Was Diddy Guilty?',
      description: 'Diddy had over 1500 baby oils in his mansion. Accused of serious crimes.',
      emo: '❤️🤑😭😂🔥 +8'
    },
    {
      path: '/Box4',
      title: '4. Is Ketchup a Smoothie?',
      description: 'Made from tomatoes (fruit), technically a smoothie?',
      emo: '❤️🤣😘😊😂🔥 +6'
    }
  ];

  return (
    <div className="navigation">
      {modules.map((module) => (
        <NavCard
          key={module.path}
          to={module.path}
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <h3>{module.title}</h3>
          <p>{module.description}</p>
          <span className="emojis">{module.emo}</span>
        </NavCard>
      ))}
    </div>
  );
}

function Home() {
 const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const userName = user?.name || "Guest";

  useEffect(() => {
    if (!user) {
      // Redirect only if no user is logged in
      navigate('/Login');
    }
  }, [user, navigate]);

  if (!user) {
    // Optionally render nothing or a loading message while redirecting
    return null;
  }
  return (
    <div className="voting-App">
      <h1 style={{ textAlign: 'center', marginTop: '1.2rem' }}>
        Welcome, {userName}!
      </h1>

      <main>
        <Routes>
          <Route path="/" element={<Demopage />} />
          <Route path="/Box1" element={<Box1 />} />
          <Route path="/Box2" element={<Box2 />} />
          <Route path="/Box3" element={<Box3 />} />
          <Route path="/Box4" element={<Box4 />} />
        </Routes>
      </main>
    </div>
  );
}

export default Home;
