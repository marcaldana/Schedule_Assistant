import React, {useState, useEffect,useContext  } from 'react'
import { useNavigate,Link } from "react-router-dom"

import UserContext from "../../context/userContext"
// im

//import '../../../../../assets/css/style.css'
import '../pages/home/Home.css'

import Header from '../layout/header/Header'
import Footer from '../layout/footer/Footer'

function UserLogout() {
  return (
    // <div className="bgcolor1">    
    <div className="bgimage">
      <Header />   
      <div className="pagemain">
        {/* <p className="pagehead">ABOUT ME</p> */}
        <h3 className="pagehead">Logout Successfully</h3>
        {/* <div className='pageinfo'>
            <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. </p>
            <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. </p>
        </div> */}
      </div>
      <Footer/>  
      
        {/* <Link to="/signin" className='clrblue txtdec'>Login</Link>&nbsp; */}
        {/* {error && <ErrorNotice message={error} clearError={() => setError(undefined)} />} */}
        
        
      
    </div>
  )
}

export default UserLogout