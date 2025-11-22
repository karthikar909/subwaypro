import React from "react";
import "./style.css";
import aboutimg from "../asset/about-img.webp";

function About (){
    return(
        <section>
        <div class="abt">
                 <p> We believe that when you eat fresh, you think fresh; and we bring this fresh<br></br> thinking in all our endeavours. We are committed to innovating better,<br></br> healthier, high-quality food that delights our customers. We are dedicated to<br></br> fostering positive impact by providing sustainable livelihoods to our suppliers<br></br> and meaningful careers to our team.<br></br><br></br></p>

                 <p>Eversub India Pvt Limited (EIPL) has the master franchise rights to open and <br></br>operate Subway restaurants in India, Sri Lanka and Bangladesh. Subway is set <br></br>to expand freshness and power through the mission of serving healthy, tasty,<br></br> and fresh food to everyone.<br></br><br></br></p>

                 <p>India is the largest market for EIPL and is focussed to expand Subway <br></br>footprint aggressively. EIPL is a fully owned subsidiary of Culinary Brands <br></br>Private Limited.</p>
        </div>
        <div >
            <img src={aboutimg} alt="about" className="right-img"/>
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
export default About;