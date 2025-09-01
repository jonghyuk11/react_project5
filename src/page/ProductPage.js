import React from 'react'
import { Button, Container } from 'react-bootstrap'
import { useNavigate, useSearchParams } from 'react-router-dom'

const ProductPage = () => {
    const navigate = useNavigate()
    const [query, setQuery] = useSearchParams()
    console.log("쿼리값1 : ", query.get("q"))
    console.log("쿼리값2 : ", query.get("num"))
    const query1 = query.get("q")
    const goHome = () => navigate("/")
  return (
    <>
        <Container className='mt-5'>
            <h1>모든 상품을 보여줌</h1>
            <p>검색 쿼리 : {query1}</p>
            <div className='my-3'>
                <img src='/images/1.jpg' height={350} />
                <img src='/images/2.jpg' height={350} />
            </div>
            <p>
                <Button variant='primary' onClick={goHome}>홈으로 이동</Button>
            </p>
        </Container>
    </>
  )
}

export default ProductPage