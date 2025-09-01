import React from 'react'
import { useNavigate } from 'react-router-dom'
import {Container, Button} from 'react-bootstrap'

const AboutUs = () => {
    const navigate = useNavigate()
    const goHome = () => {
        navigate("/")
    }
  return (
    <>
        <Container className='mt-5'>
            <h2>AboutUs페이지 입니다.</h2>
            <Button variant="primary" onClick={goHome}>홈으로 이동하기</Button>
        </Container>
    </>
  )
}

export default AboutUs