import React from 'react'

import { Row,Col } from 'react-bootstrap'

const Task1 = () => {
  return (
    <div>
     <div className='container4'>
            <div className='text2'>Explore what you can do with Uber</div>
        <Row>
            <Col className='c1' lg={3} md={6}>
        <div className='box13'>Ride</div>
            </Col>
            <Col className='c2' lg={3} md={6}>
        <div className='box14'>Reserve</div>
            </Col>
            <Col className='c3' lg={3} md={6}>
        <div className='box15'>Bike</div>
            </Col>
            <Col className='c4' lg={3} md={6}>
        <div className='box16'>Intercity</div>
            </Col>
            <Col className='c5' lg={3} md={6}>
        <div className='box17'>Parcel</div>
            </Col>
            <Col className='c6' lg={3} md={6}>
        <div className='box18'>Airport</div>
            </Col>
        </Row>
       </div>
    </div>
  )
}

export default Task1