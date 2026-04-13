import React from "react";
import sign from "../assets/sign.png"
function Footer() {
  return (
   <div style={{display:"flex"}}>
        <div style={{padding:"40px"}}>
            <h1 style={{fontWeight:"600",fontSize:"60px",lineHeight:"100%",fontFamily:"open sans",fontStyle:"semiBold"}}>Get access</h1>
            <p style={{fontSize:"24px"}}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        </div>
        <div>
            <img src={sign} alt="sign up" />
        </div>

   </div>
  );
}

export default Footer;