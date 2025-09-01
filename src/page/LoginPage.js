import React from 'react'
import { Container } from 'react-bootstrap'
import { Link } from 'react-router-dom'

const LoginPage = () => {
  return (
    <>
        <Container className='mt-5'>
            <h1 className='fw-bold'>LoginPage</h1>
            <p>로그인 하세요</p>
            <Link to="/">홈으로 이동</Link>
        </Container>
    </>
  )
}

export default LoginPage