import React from 'react'
import { Link, useNavigate } from 'react-router-dom';
import {Button, Container} from 'react-bootstrap'

const MainHome = () => {
  const navigate = useNavigate()
  const goToProduct = () => navigate("/products?q=pants")
  return (
    <>
      <Container className='mt-5'>
          <h1>MainHome페이지 입니다.</h1>
          <Link to="/login">로그인 페이지</Link>
          <br />
          <Link to="/mypage">마이 페이지</Link>
          <br />
          <Link to="/aboutUs">AboutUs로 이동</Link>
          <br />
          <Link to="/products">상품리스트페이지로 이동합니다.</Link>
          <br />
          <Button variant='primary mt-2' onClick={goToProduct}>제품검색페이지로 이동</Button>
      </Container>
    </>
  )
}

export default MainHome