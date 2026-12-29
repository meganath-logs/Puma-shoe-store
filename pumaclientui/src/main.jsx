import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Header from './assets/component/Header/Header.jsx';
import Footer from './assets/component/footer/Footer.jsx';

import Mainpage from './assets/component/Pages/Mainpage.jsx';
import Mens from './assets/component/Pages/Mens.jsx';
import Womens from './assets/component/Pages/Womens.jsx';
import Newcollections from './assets/component/Pages/Newcollections.jsx';

import Login from './assets/component/Forms/Login.jsx';
import Signup from './assets/component/Forms/Signup.jsx';
import Support from './assets/component/Forms/Support.jsx';

export default function Main() {
  return (
    <div>
      <Header />

      <Routes>
        <Route path="/" element={<Mainpage />} />
        <Route path="/mens" element={<Mens />} />
        <Route path="/womens" element={<Womens />} />
        <Route path="/newcollections" element={<Newcollections />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/support" element={<Support />} />
      </Routes>

      <Footer />
    </div>
  );
}