import {Outlet} from 'react-router-dom';
import './App.css';
import Header from './Common/Header';
import { useState, useEffect } from 'react';


function App() {
  let [data, setData]=useState([]);

  useEffect(()=>{
    const fetchStudentData=async()=>{
      try{
        const response=await fetch("/Student.json");
        const da=await response.json();
        setData(da);
      }catch(err){}
    };
    fetchStudentData();
  },[]);
  console.log(data);
  return (
    <div className="App">
      <Header></Header>
      <Outlet
        context={{
          data,
        }}>
      </Outlet>
    </div>
  );
}

export default App;