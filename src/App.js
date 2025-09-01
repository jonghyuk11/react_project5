import './App.css';
import AboutUs from './page/AboutUs';
import MainHome from './page/MainHome';
import 'bootstrap/dist/css/bootstrap.min.css';
import {Routes, Route, Navigate} from 'react-router-dom'
import ProductPage from './page/ProductPage';
import ProductDetailPage from './page/ProductDetailPage';
import MyPage from './page/MyPage';
import LoginPage from './page/LoginPage';
import { useState } from 'react';

// npm i react-router-dom@6 터미널 설치

function App() {
  const [authenticate, setAuthenticate] = useState(true)

  // 로그인페이지로 리다이렉트 합니다. <Navigate to="/login" />/
  const PrivateRoute = () => {
    return authenticate === true ? <MyPage /> : <Navigate to="/login" />
  }
  
  return (
    <>
      <Routes>
        <Route path='/' element={<MainHome />} />
        <Route path='/aboutUs' element={<AboutUs />} />
        <Route path='/products' element={<ProductPage />} />
        <Route path='/products/:id/:num' element={<ProductDetailPage />} />
        <Route path='/login' element={<LoginPage />} />
        <Route path='/mypage' element={<PrivateRoute />} />
      </Routes>
    </>
  );
}

export default App;
