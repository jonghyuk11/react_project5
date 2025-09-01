import React from 'react'
import { Container } from 'react-bootstrap'
import { Link } from 'react-router-dom'

const MyPage = () => {
  return (
    <>
        <Container>
            <h1 className='fw-bold'>MyPage</h1>
            <p>MyPage에 오신것을 환영합니다.</p>
            <Link to="/">홈으로 이동</Link>
        </Container>
    </>
  )
}

export default MyPage