import React from 'react'
import '../../../assets/css/pagestyle.css'
import './About.css'

import Header from '../../layout/header/Header'
import Footer from '../../layout/footer/Footer'

function About() {
  return (
    <div className="bgimage">
      <Header />     
      <div className="pagemain">
        <p className="pagehead">ABOUT ME</p>
        <div className='pageinfo'>
            <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. </p>
            <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. </p>
        </div>
      </div>
      <Footer/>       
    </div>
  )
}

export default About