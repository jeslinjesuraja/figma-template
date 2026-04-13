import React from 'react'
import insta from "../assets/insta.png"
import fb from "../assets/fb.png"
import logo from "../assets/logo.png"

function Navbar() {
  return (
     <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "10px",
        background: "black",
        margin:"0 0"
      }}
    >
      <img src={logo}  alt="Logo" />
      <h1 
      style={{marginRight:"1050px",color:"white"}}>Logo</h1>

      <div style={{ display: "flex", gap: "40px" ,marginRight:"20px",marginTop:"20px"}}>
        <img src={insta} alt="Instagram" />
        <img src={fb} alt="Facebook" />
      </div>
    </div>
  )
}

export default Navbar

