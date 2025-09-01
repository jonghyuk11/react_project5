import React from 'react'
import { Container } from 'react-bootstrap'
import { useParams } from 'react-router-dom'

const ProductDetailPage = () => {
    const {id, num} = useParams();
    // console.log("결과는 뭐가 나오지? ", params)
  return (
    <Container className='mt-5'>
        <h1>ProductDetailPage</h1>
        <p>아이디 : {id}</p>
        <p>넘버 : {num}</p>
    </Container>
  )
}

export default ProductDetailPage