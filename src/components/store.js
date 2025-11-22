import React from "react";
import "./style.css"
import Dropdown from 'react-bootstrap/Dropdown';
import { Button } from "react-bootstrap";
import aboutimg from "../asset/about-img.webp";

function Store() {
  return (
    <section>
      <div class="drop">
           <h1>STORE LOCATOR</h1>
    <Dropdown>
      <Dropdown.Toggle variant="light" id="dropdown-basic">
        State
      </Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item>Action</Dropdown.Item>
        <Dropdown.Item>Another action</Dropdown.Item>
        <Dropdown.Item>Something else</Dropdown.Item>
      </Dropdown.Menu>
        <Dropdown.Toggle variant="light" id="dropdown-basic"> City</Dropdown.Toggle>
         <Dropdown.Menu>
        <Dropdown.Item>no option</Dropdown.Item>
        
      </Dropdown.Menu>
        <Dropdown.Toggle variant="light" id="dropdown-basic"> Area</Dropdown.Toggle>
       <Dropdown.Menu>
        <Dropdown.Item>no option</Dropdown.Item>
        </Dropdown.Menu>
    </Dropdown>
      <div className="d-flex gap-2 mb-2">
        <Button variant="light" size="lg">SUBMIT</Button>
        </div>
    </div>
    <div class="str">
      <h1><center>Please select the State and City to list the stores</center></h1>
    </div>
    <div>
      <img src={aboutimg}alt="img" className="footimg" />
    </div>
      <div class="herosec">
            <div>
           <h3>Contact</h3> <br></br>

            <h4>Customer Care</h4><br></br>

             <h4>Opt Out</h4>
             </div>
            <div>
              <h3>Subway Cares</h3>

              <h4>Nutrition Information</h4>
           </div>
           <div>
            <h3>Legal</h3>

             <h4>Privacy Policy</h4>

           <h4>Terms & Conditions</h4>

           <h4>Whistle Blowing Policy</h4> 
          </div>
          <div>
             <h3>FOR VENDOR PARTNERSHIP</h3> 
            <h4>partner@subway.in</h4>
            </div>
     </div>
        <div class="herodis">
            <h4>Registered Address: Eversub India Private Limited, 6th Floor, Vaman Centre, Makwana Road Marol, Andheri East, Mumbai-400059, Maharashtra</h4>
           <h4> All rights reserved. SUBWAY® is a Registered Trademark of Subway IP LLC. ©2022 Subway IP LLC., and is licensed to Eversub India Private Limited under an exclusive master franchisee arrangement for the territory of the Republic of India. </h4>
           </div>
    </section>
  );
}

export default Store;
