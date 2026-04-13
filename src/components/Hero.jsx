import React from 'react'
import man from "../assets/man_image.png"
import sign from "../assets/sign.png"
function Hero() {
  return (
    <div style={{ display: "flex" }}>
      
      <img
        src={man}
        style={{ width: "45%" }}
      />

      <div style={{ padding: "40px", width: "50%" }}>
        <h1 style={{fontFamily: "Arial, sans-serif",fontStyle:"semiBold",fontSize:"60px",lineHeight:"100%"}}>Introduce your product</h1>
        <p style={{fontSize:"24px"}}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur.</p>

        {/* <h3 style={{fontSize:"36px",fontStyle:"semiBold",fontFamily:"open sans"}}>Sign up</h3>

        <input
          type="text"
          placeholder="Name"
          style={{
            display: "block",
            margin: "10px 0",
            padding: "10px",
            width: "100%"
          }}
        />

        <input
          type="email"
          placeholder="Email"
          style={{
            display: "block",
            margin: "10px 0",
            padding: "10px",
            width: "100%"
          }}
        />

        <button
          style={{
            padding: "10px 20px",
            background: "black",
            color: "white",
            border: "none"
          }}
        >
          Sign up
        </button> */}
        <img src={sign} alt="sign up" />
      </div>
    </div>
  );
}

export default Hero;