import Navbar from '../components/Navbar';
import { Outlet, useLocation } from 'react-router-dom';

const Layout = () => {
  const location = useLocation();
  const hideNavbar = location.pathname === '/login';

  return (
    <>
      {!hideNavbar && <Navbar />}
      <div className="page-content">
        <Outlet />
      </div>
    </>
  );
};

export default Layout;
