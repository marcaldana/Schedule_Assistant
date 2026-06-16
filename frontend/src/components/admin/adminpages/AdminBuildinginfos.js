import React,{ useState, useMemo, useEffect, useContext } from 'react';
import { useNavigate,Link } from "react-router-dom"
import DataTable , { createTheme } from 'react-data-table-component';

import 'bootstrap/dist/css/bootstrap.min.css';
import './adminpages.css'

import Common  from '../../../Common.js'
import UserContext from "../../../context/userContext"

import { Button,Form, 
  Modal, ModalHeader, ModalBody, ModalFooter,
  FormGroup,  Input,  Label,
  ListGroup, ListGroupItem, 
  ListGroupItemHeading, ListGroupItemText } from 'reactstrap';

import axios from "axios";
import { left } from '@popperjs/core';

import { confirmAlert } from 'react-confirm-alert'; // Import
import 'react-confirm-alert/src/react-confirm-alert.css'; // Import css

// createTheme creates a new theme named solarized that overrides the build in dark theme
createTheme('solarized', {
  text: {
    primary: '#268bd2',
    secondary: '#2aa198',
  },
  background: {
    // default: '#f7f5f5',
    default: '#fff',
  },
  context: {
    background: '#cb4b16',
    text: '#FFFFFF',
  },
  divider: {
    default: '#ccc',
  },
  action: {
    button: 'rgba(0,0,0,.54)',
    hover: 'rgba(0,0,0,.08)',
    disabled: 'rgba(0,0,0,.12)',
  },
  heading:{
    textalign:'left'
  }
}, 'dark');


function AdminBuildinginfos(args) {

  const [selectedRows, setSelectedRows] = useState([]);
  const [res, setRes] = useState([]);
  const [resinfo, setResinfo] = useState([]);
  const [datainfo, setDatainfo] = useState(""); 

  const base_url = Common.baseUrl

  const [modal, setModal] = useState(false);

  const toggle = () => setModal(!modal);
  const handleClose = () => setModal(false);

  const [show, setShow] = useState(false);
  const toggleadd = () => setShow(!show);
  const handleOff = () => setShow(false);
  const handleOn = () => setShow(true);

  const [isActive, setIsActive] = useState(false);

  //const [name, setName] = useState("");
  //const [description, setDescription] = useState("");
  
  const [totalRows, setTotalRows] = useState(0);
  const [perPage, setPerPage] = useState(10);

  //csv file information
  const [inputs, setInputs] = useState({
    
    name: "",
    address:"",
    description:"",  
    num_labs:0,
  });

  const { userData,setUserData } = useContext(UserContext)
  //const [departmentinfo, setDepartmentinfo] = useState("");
  
  const dataChange = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });    
  };

  const handleChange = value => {
    setSelectedRows(value);
  }

  const handlePageChange = page => {
    getData(page, perPage);
  }

  const handlePerRowsChange = async (newPerPage, page) => {
    setPerPage(newPerPage);
  }
  const viewRow = (e) => {    
    const dataid = e.target.id 
   
    setModal(!modal);
    setDatainfo(dataid)
    getDataInfo(dataid)     
    
  }
  //Get department data
  const getDataInfo = async(buildinginfosid)=>{
    // let labtypeid = labtypeid
    let payload = { buildinginfosid }  
    //console.log("payload---"+payload)
    await axios        
        // .post(base_url+"/department/getData", payload,{
        //   headers: {'Content-Type': 'application/json',
        //              'Authorization': 'Bearer '+userData.token
        //            }
        // }) 
        .post(base_url+"/buildinginfos/getData", payload,{
            headers: {'Content-Type': 'application/json',
                       'Authorization': 'Bearer '+userData.token,
                      //  'Access-Control-Allow-Origin': '*' 
                     }
          }) 
        .then(res => {
            console.log("response dataaaaa--"+res.data)            
            // setResinfo(res.data);             
            setResinfo(res.data[0]);       
        })
        .catch((error) => {
            console.log(error);
        })
        //console.log("resinfo---new"+resinfo)

  }
 
  const addRow = () => {
    console.log("add row");     
    setShow(!show);      
    console.log("show--"+show)     
  } 

  //save the data
  const addData = async(e)=>{
        
    e.preventDefault();
   
    let name = inputs.name
    let address = inputs.address
    let description = inputs.description
    let num_labs = inputs.num_labs
    //let status = 1 -- added in laravel

    let payload = { name,address,description,num_labs }
    console.log("datainfo--"+payload)
    // e.preventDefault()
    // const newUser = {name,email,password,usertype}
    // console.log(newUser)
    // const resdata = await axios.post(base_url+'/register', newUser)
    // console.log(resdata.data)   
    // if(resdata.data){
    //     navigate('/signin')
    //     setMessage("Saved successfully")
    // }else{
    //   setMessage("Not Saved successfully")
    // }
    console.log("token--"+userData.token)
    await axios
    //   .post(base_url+"/department/saveData", payload,{
    //     headers: {'Content-Type': 'application/json',
    //                'Authorization': 'Bearer '+userData.token
    //              }
    //   })
    .post(base_url+"/buildinginfos/saveData", payload,{
        headers: {'Content-Type': 'application/json',
                   'Authorization': 'Bearer '+userData.token,
                  //  'Access-Control-Allow-Origin': '*' 
                 }
      }) 
      .then((res) => {
        handleOff()
        getData()
      })
      .catch((err) => {
        console.log(err);
      });
  }

  const columns = useMemo(
    () => [
      {
        name: 'name',
        selector: row => row.name,
        sortable: true,
        grow: 1,
       },
       {
        name: 'address',
        selector: row => row.address,
        sortable: true,
        grow: 1,
       }, 
      {
        name: 'description',
        selector: row => row.description,
        sortable: true,
        grow: 1,
       },
       {
        name: 'num_labs',
        selector: row => row.num_labs,
        sortable: true,
        grow: 1,
       },           
      {
        name:"Action",
        cell: (row) => <div className="btn-group" role="group" aria-label="Basic example">
          
          {/* <a className='btn btn-primary' href={`${base_url}/api/csv/${row.id}`} target='_blank'>
              View
            </a>          */}
            <button 
              type="button" 
              id={row.id}             
              onClick={(e)=>{             
                viewRow(e)
            }}
          className="btn btn-primary">View</button> &nbsp;&nbsp;
      </div>,
        ignoreRowClick: true,
        allowOverflow: true,
        selector: false
      },
    ],[],
    );

// get all the data information
// const getData = async(page, per_page)=>{
  const getData = async()=>{
    
    return await axios
        //  .get(base_url+`/department/getAllData?page=${page}&per_page=${per_page}`,{
        
        //   .get(base_url+`/department/getAllData`,{
        //   headers: {'Content-Type': 'application/json',
        //              'Authorization': 'Bearer '+userData.token
        //            }
        // }) 
        .get(base_url+`/buildinginfos/getAllData`,{
            headers: {'Content-Type': 'application/json',
                       'Authorization': 'Bearer '+userData.token,
                    //    'Access-Control-Allow-Origin': '*' 
                     }
          })               
        .then(res => {         
          setRes(res.data);
          setTotalRows(res.data.total);
        })
        .catch((error) => {
          console.log(error);
        })
  }

  let showTextbox = ()=>{    
    setIsActive(true)
  }
   
  // const viewRow = (e) => {
   
  //   const departmentid = e.target.id  
  //   console.log("departmentid--"+departmentid)  
  //   setModal(!modal);
  //   setDepartmentinfo(departmentid)
  //   getDataInfo(departmentid)    
    
  // }

  useEffect(() => {
      getData();
      //getData(1,perPage);     
  // }, [perPage]);
  }, []);

  return (
    <div className="stationpage">
      <p>
        <button 
              type="button" 
              id="addrec"            
              onClick={(e)=>{             
                 addRow()                
              }}
            className="btn btn-success float-end addbtn">Add Data</button> 
      </p>
        <DataTable
            title="Building Info"
             data={res}            
             columns={columns}             
             theme="solarized"
             selectableRows
             pagination
             paginationServer
            //  paginationTotalRows={totalRows}
            //  onChangePage={handlePageChange}
            //  onSelectedRowsChange={handleChange}             
          
         />
             

       {/* Department data add pop up */}
       <Modal isOpen={show} toggleadd={addRow} {...args}>        
          <ModalHeader toggle={handleOff}>Add Building</ModalHeader>
          <ModalBody>          
          <div className="sinfo">
              <Form className="form" onSubmit={addData}>
                  
                  <FormGroup>                    
                    <Input
                      type="text"
                      name="name"
                      id="name"
                      placeholder="Building Name"
                      value={inputs.name}
                      onChange={dataChange}
                    />
                  </FormGroup>
                  <FormGroup>                    
                    <Input
                      type="text"
                      name="address"
                      id="address"
                      placeholder="Address"
                      value={inputs.address}
                      onChange={dataChange}
                    />
                  </FormGroup> 
                  <FormGroup>                    
                    <Input
                      type="text"
                      name="description"
                      id="description"
                      placeholder="Description"
                      value={inputs.description}
                      onChange={dataChange}
                    />
                  </FormGroup>  
                  <FormGroup>                    
                    <Input
                      type="text"
                      name="num_labs"
                      id="num_labs"
                      placeholder="Number Of Labs"
                      value={inputs.num_labs}
                      onChange={dataChange}
                    /> 
                    </FormGroup>                         
                  
                <Button>Submit</Button>
              </Form>
            </div>
          </ModalBody>
          <ModalFooter>           
            <Button color="secondary" onClick={handleOff}>
              Cancel
            </Button>
          </ModalFooter>
       </Modal>

       {/* Department data view pop up */}
       <Modal isOpen={modal} toggle={viewRow} {...args}>        
          <ModalHeader toggle={handleClose}>Building View</ModalHeader>
          <ModalBody>
          <div className="sinfo">           
            <ListGroup>
              {resinfo.name &&
                <ListGroupItem active>
                  <ListGroupItemHeading className="viewsubhead">Building Name</ListGroupItemHeading>
                  <ListGroupItemText>
                  {resinfo.name} 
                  </ListGroupItemText>                    
                </ListGroupItem>
              }
              
              {resinfo.address &&
                <ListGroupItem>
                  <ListGroupItemHeading className="viewsubhead">Address</ListGroupItemHeading>
                  <ListGroupItemText>
                  {resinfo.address}
                  </ListGroupItemText>                  
                </ListGroupItem>
              } 
              {resinfo.description &&
                <ListGroupItem>
                  <ListGroupItemHeading className="viewsubhead">Description</ListGroupItemHeading>
                  <ListGroupItemText>
                  {resinfo.description}
                  </ListGroupItemText>                  
                </ListGroupItem>
              }
              {resinfo.num_labs &&
                <ListGroupItem>
                  <ListGroupItemHeading className="viewsubhead">Number of Labs</ListGroupItemHeading>
                  <ListGroupItemText>
                  {resinfo.num_labs}
                  </ListGroupItemText>                  
                </ListGroupItem>
              }              
               
            </ListGroup>
            </div>            
          </ModalBody>
          <ModalFooter>           
            
            <Button color="secondary" onClick={handleClose}>
              Cancel
            </Button>
          </ModalFooter>
       </Modal>

    </div>
  )
}

export default AdminBuildinginfos