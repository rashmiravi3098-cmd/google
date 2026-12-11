import React from 'react'
import js from '../assets/js.jpg'

const Task = () => {

  return (
    <div>
        <div className='container'>
            <div className='container1'>
                <div className='box1'>Uber</div><br></br>
                <div className='box2'>Ride</div><br></br>
                <div className='box3'>Drive</div><br></br>
                <div className='box4'>Business</div><br></br>
                <div className='box5'>About</div>
             </div>
            <div className='container2'>
                <div className='box6'>EN</div><br></br>
                <div className='box7'>Help</div><br></br>
                <div className='box8'>Log in</div><br></br>
                <div className='box9'>Sign up</div>
            </div>
        </div>
        <div className='container3'>
            <div className='box10'>
                <p>Chennai,IN Change city</p><br></br>
                <div className='text'>Go Anywhere</div><br></br>
                <button type="button" className="btn">Pickup Now</button>
                <button type="button" className="btn1">Pickup location</button>
                <button type="button" className="btn2">Dropoff location</button>
                <button type="button" className="btn3">see prices</button>
                <div className='text1'>Log in to check your activity</div>
            </div>
            <div className='box11'>
                <img src={js}className='js'/>
                <div className='box12'>Ready to travel</div>
            </div>
        </div>
       </div>
  )
}

export default Task