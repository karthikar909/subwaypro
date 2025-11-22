import React from "react";
import "./style.css";
import Crispers from "../asset/Crispers.jpg";
import CheesyAmerican from "../asset/Cheesy American BBQ.jpg";
import cheesychicken from "../asset/Cheesy Chicken Tikka.jpg";
import lamp from "../asset/Cheesy Lamb Pepperoni.jpg";
import potatao from "../asset/Potatao Chilli Cheese.jpg";
import keema from "../asset/Chicken Keema Melt.jpg";
import cheesypanneer from "../asset/Cheesy Paneer.jpg";
import headline from "../asset/HeadlineText.png";
import discover from"../asset/discover-more.png";

function Menu(){
    return(
     <section>
        <div class="headlinemenu">
            <img src={headline}alt="img"/>
        </div>
        <div class="menu">
            <div>
                <img src={CheesyAmerican}alt="img"/>
                <h2>Cheesy American BBQ</h2>
            </div>
             <div>
                <img src={cheesychicken }alt="img"/>
                <h2>Cheesy Chicken Tikka</h2>
            </div>
             <div>
                <img src={lamp }alt="img"/>
                <h2>Cheesy Lamb Pepperoni</h2>
            </div>
            </div>
            <div class="menu">
             <div>
                <img src={ potatao}alt="img"/>
                <h2>Potatao Chilli Cheese</h2>
            </div>
             <div>
                <img src={keema}alt="img"/>
                <h2>Chicken Keema Melt</h2>
            </div>
             <div>
                <img src={cheesypanneer}alt="img"/>
                <h2>Cheesy Paneer</h2>
            </div>
        </div>
        <div class="menu3">
            <img src={discover}alt="img"/>
        </div>
        <div class="menu4"> 
            <h1>CREATE YOUR OWN SUB</h1>
            </div>
            <div class="menu4">
            <h1>SALAD&WRAPS</h1>
            </div>
            <div class="menu4">
            <h1>TREATS&SIDES</h1>
            </div>
      <div class="menu5">
      <h2>🔥NEW NEW NEW CRISPERS</h2>
      <h2>🔥subway MUNCH-MUNCH</h2>  
      <h2>🔥subwayCAN’T STOP AT JUST ONE</h2> 
       </div>
      <div class="menuintro">
          <p>INTRODUCING<br></br>CRISPERS</p>
      </div>
      <div>
        <img src={Crispers} alt="img" className="menuimg"/>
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
export default Menu;