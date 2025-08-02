import React from 'react';
import guiltyImg from '../Assets/guilty.jpg'; // Corrected path

function Footer() {
  return (
    <footer>
      <img src={guiltyImg} alt="Guilty" />
    </footer>
  );
}

export default Footer;
