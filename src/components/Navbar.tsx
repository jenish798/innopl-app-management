import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { logout } from '../features/auth/authSlice';
import './Navbar.css';
import {useGetCurrentUserQuery} from '../features/profile/profileSlice';

const Navbar: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector((s) => s.auth.user);
  console.log("Navbar user", user);
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: currentUser, isLoading } = useGetCurrentUserQuery();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };



  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h2 className="nav-logo">Management App</h2>

        <div
          className={`menu-toggle ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <div className="nav-left">
            <Link to="/todos" onClick={() => setMenuOpen(false)}>
              Todos
            </Link>
            <Link to="/profile" onClick={() => setMenuOpen(false)}>
              Profile
            </Link>
          </div>

          <div className="nav-right">
            {user ? (
              isLoading ? (<p>Loading</p>):
              <>
                <span className="nav-user">{currentUser?.name}</span>
                <button onClick={handleLogout}>Logout</button>
              </>
            ) : (
              <Link to="/login" onClick={() => setMenuOpen(false)}>
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
