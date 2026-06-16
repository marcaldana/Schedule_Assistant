import React,{useState} from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useNavigate,Link,NavLink } from "react-router-dom"
import axios from 'axios'

import './AuthStyle.css'
import Common  from '../../Common.js'

import Header from '../layout/header/Header'

function SignUp() {
 
  const [name, setName] = useState()
  const [email,setEmail]= useState()
  const [password, setPassword] = useState()
  const [usertype, setUsertype] = useState(0)
  const [message, setMessage] = useState("")

  const navigate = useNavigate()
  const base_url =Common.baseUrl
  
  const submitSignUp = async(e)=>{    
    e.preventDefault()
    const newUser = {name,email,password,usertype}
    console.log(newUser)

    const newUserEmail = {email}
    const resemail = await axios.post(base_url+'/checkemail', newUserEmail)
    
    // if(resemail.data){
    //     navigate('/signupemail')        
    // }else{
    //     const resdata = await axios.post(base_url+'/register', newUser)
    //     console.log(resdata.data)   
    //     if(resdata.data){
    //         // navigate('/signin')
    //         navigate('/signupinfo')
    //         setMessage("Saved successfully")
    //     }else{
    //         setMessage("Not Saved successfully")
    //     }
    // }  
    const resdata = await axios.post(base_url+'/register', newUser)
        console.log(resdata.data)   
        if(resdata.data){
            // navigate('/signin')
            navigate('/signupinfo')
            setMessage("Saved successfully")
        }else{
            setMessage("Not Saved successfully")
        }  
  }
  return (
    <div className="bgimage">
      <Header/>
      <div className="pagemain">
        <p className="pagehead">SIGN UP</p>
        <div className='pageinfo'>
            <p className="txtcolor"> {message} </p>
                <Form onSubmit={submitSignUp}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                    <Form.Control type="text" placeholder="Name" id="name" 
                    name="name"
                    onChange={e=>{                  
                        setName(e.target.value)
                        }
                    }/>
                </Form.Group>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                    <Form.Control type="email" placeholder="Email" id="email"
                    name="email"
                    onChange={e=>{                
                        setEmail(e.target.value)
                    }
                    }/>
                </Form.Group>

                <Form.Group className="mb-3" controlId="formBasicPassword">
                    <Form.Control type="password" placeholder="Password" id="password"
                        name="password"
                        onChange={e=>{                
                        setPassword(e.target.value)
                    }
                    }/> 
                </Form.Group>

                <Form.Group className="mb-3" controlId="formBasicUsertype">
                    
                    <Form.Control
                    as="select"
                    value={usertype}
                    // onChange={e => {
                    //   console.log("e.target.value", e.target.value);
                    //   setUsertype(e.target.value);
                    // }}
                    onChange={e=>{                  
                        setUsertype(e.target.value)
                    }}
                    >
                    <option value="">Select User type</option>
                    <option value="2">Faculty</option>
                    <option value="3">Student</option>              
                    </Form.Control>
                </Form.Group>
                
                <Button variant="primary" type="submit">
                    Submit
                </Button>          
                {/* <Link to="/signin">Login</Link> */}
            </Form>
        </div>
      </div>
      {/* <div className="authmain">
          <h2 className="txtwhite">SignUp</h2>
            <p className="txtcolor"> {message} </p>
            <Form onSubmit={submitSignUp}>
              <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Control type="text" placeholder="Name" id="name" 
                  name="name"
                  onChange={e=>{                  
                      setName(e.target.value)
                    }
                  }/>
              </Form.Group>
              <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Control type="email" placeholder="Email" id="email"
                  name="email"
                  onChange={e=>{                
                    setEmail(e.target.value)
                  }
                }/>
              </Form.Group>

              <Form.Group className="mb-3" controlId="formBasicPassword">
                <Form.Control type="password" placeholder="Password" id="password"
                    name="password"
                    onChange={e=>{                
                    setPassword(e.target.value)
                  }
                }/> 
              </Form.Group>

              <Form.Group className="mb-3" controlId="formBasicUsertype">
                
                <Form.Label>Select Norm Type</Form.Label>
                <Form.Control
                  as="select"
                  value={usertype}
                  // onChange={e => {
                  //   console.log("e.target.value", e.target.value);
                  //   setUsertype(e.target.value);
                  // }}
                  onChange={e=>{                  
                    setUsertype(e.target.value)
                  }}
                >
                  <option value="">Select User type</option>
                  <option value="2">Faculty</option>
                  <option value="3">Student</option>              
                </Form.Control>
              </Form.Group>
              
              <Button variant="primary" type="submit">
                Submit
              </Button>          
              <Link to="/signin">Login</Link>
            </Form>
        </div> */}
    </div>
     )
}

export default SignUp