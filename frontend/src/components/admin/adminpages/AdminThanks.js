import React, {useState, useEffect,useContext  } from 'react'
import { useNavigate,Link } from "react-router-dom"

import UserContext from "../../../context/userContext"
// import ErrorNotice from "../../../components/misc/ErrorNotice"

import '../adminmain/AdminMain.css'
function AdminThanks() {

  const [error, setError] = useState();
  const navigate = useNavigate();

    return (
        <div className='auth-page justify-content-center'>     
            <h3>Logout Successfully</h3>
            <Link to="/signin" className='clrblue txtdec'>Login</Link>&nbsp;
            {/* {error && <ErrorNotice message={error} clearError={() => setError(undefined)} />} */}
            
            <Link to="/" className='clrblue'>Home</Link>
        </div>
    )
}

export default AdminThanks