import React from "react";
import homebg from "../asset/home-bg-text.webp";
import subway from "../asset/Subway-Meal.jpg";
import "./style.css";

function Home (){
    return(
        <section>
       <div class="heroimg">
       <img src={homebg}alt="img"/>
        </div>
        <div>
            <img src={subway}alt="img" className= "meals"/>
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
export default Home;