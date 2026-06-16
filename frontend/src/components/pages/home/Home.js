import React from 'react'

//import '../../../../../assets/css/style.css'
import './Home.css'

import Header from '../../layout/header/Header'
import Footer from '../../layout/footer/Footer'
import HomeMain from './HomeMain'

function Home() {
  return (
    // <div className="bgcolor1">    
    <div className="bgimage">
      <Header />     
      <HomeMain/>
      <Footer/>       
    </div>
  )
}

export default Home

// import React from 'react';
// import './Home.css';
// function Home(props) {
//     return (
//         <div className="container-fluid">
//             <div className="navbar">
//                 <a href="#">Homepage</a>
//                 <a href="#">Testimonials</a>
//                 <a href="/signup">Register</a>
//                 <a href="/signin">Login</a>              

//             </div>
//         </div>
//     );
// }

// export default Home;