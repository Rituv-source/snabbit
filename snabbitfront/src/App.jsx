import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Service from './Page/Service';
import Cart from './Page/Cart';
import Home from './Page/Home';
import Aboutus from './Page/Aboutus';
import Contactus from './Page/Contactus';
import Login from './Login';
import Admin from './Page/Admin';
import React from 'react';
import { useAuth } from './context/AuthContext.jsx';

function App() {
  const { isLogin, isAdmin, useremail, login, logout } = useAuth();
  return (
    <>
      {isLogin ? (
        isAdmin ? (
          <Admin/>
        ) : (
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Layout useremail={useremail} setIsLogin={logout} />}>
                <Route index element={<Home />} />
                <Route path="Service" element={<Service useremail={useremail}/>} />
                <Route path="Aboutus" element={<Aboutus />} />
                <Route path="Contactus" element={<Contactus />} />
                <Route path="Cart" element={<Cart useremail={useremail}/>} />
                <Route path="*" element={<div className='align-items-center text-center fs-1'>Page Not Found</div>} />
              </Route>
            </Routes>
          </BrowserRouter>
        )
      ) : (
        <Login onLogin={login} />
      )}
    </>
  );
}

export default App;
