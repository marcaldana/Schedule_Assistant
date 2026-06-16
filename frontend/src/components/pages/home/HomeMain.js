import React from 'react'
import './Home.css'
// import picleft from "../../../assets/images/ComputerLab2020.jpg"
import picleft from "../../../assets/images/computer_lab_1.jpg"
import picright from "../../../assets/images/marvin_meyer_1.jpg"
function HomeMain() {
  return (
    <div class="container-fluid  marginpage">
      <div class="row">
        <div class="col-sm dataalign">
          <img
              src={picleft}
              // width="300"
              // height="200"
              //className="d-inline-block align-top"
              // alt="React Bootstrap logo"
              />
              <p className='homesubhead'> View Lab schedule</p>
              <p className='homedata'>  fdgfdgfdg
                fdgfdgfdgdfgfdg
                fdgfdgdfgd
              </p>
        </div>
        <div class="col-sm dataalign">
          <img
              src={picright}
              // width="300"
              // height="200"
              //className="d-inline-block align-top"
              // alt="React Bootstrap logo"
            />
            <p className='homesubhead'> View Lab schedule</p>
              <p className='homedata'>  fdgfdgfdg
                fdgfdgfdgdfgfdg
                fdgfdgdfgd
              </p>
        </div>
        {/* <div class="col-sm">
          One of three columns
        </div> */}
      </div>
    </div>
  )
}

export default HomeMain