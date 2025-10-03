import React from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

function Layout({useremail,setIsLogin}) {
  const { useremail: emailFromCtx, logout } = useAuth();
  return (
    <div>
      <header>
        <Header useremail={emailFromCtx || useremail} setIsLogin={setIsLogin || logout}/>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>
        <Footer/>
      </footer>
    </div>
  );
}

export default Layout;