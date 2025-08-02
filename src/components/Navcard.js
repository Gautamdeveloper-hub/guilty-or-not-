// component/NavCard.js
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

function NavCard({ to, children, ...props }) {
  return (
    <motion.div {...props} className="nav-card">
      <Link to={to} className="card-link">
        {children}
      </Link>
    </motion.div>
  );
}

export default NavCard;
