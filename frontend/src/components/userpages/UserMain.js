import React from 'react'

//import '../../../../../assets/css/style.css'
import '../pages/home/Home.css'

import UserHeader from '../layout/header/UserHeader'
import Footer from '../layout/footer/Footer'
import UserProfile from './UserProfile'

function UserMain() {
  return (
    // <div className="bgcolor1">    
    <div className="bgimage">
      <UserHeader />     
      <div className="pagemain">
        <p className="pagehead">WELCOME USER</p>
        <h3 className="pagehead">YOU ARE NOW SIGNED IN, YOU MAY VIEW LAB SCHEDULE</h3>
        <div className='pageinfo'>
            <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. </p>
            <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. </p>
        </div>
      </div>
      <Footer/>       
    </div>
  )
}

export default UserMain