function Product({ title, description, image }) {
  return (
    
    <div style={{ display: "flex", backgroundColor: "#222", color: "white", marginBottom: "10px", border: "1px solid white" }}>
      

      <div style={{ flex: "0.6", padding: "30px" }}>
        <h2 style={{ fontSize: "60px" }}>{title}</h2>
        <p style={{ fontSize: "30px" ,lineHeight: "100%",fontFamily:"open sans"}}><strong>Description</strong></p>
        <p style={{alignItems:"center",fontFamily:"open sans",lineHeight:"100%",fontSize:"24px"}} >{description}</p>
      </div>

    
      <div style={{ flex: "1" }}>
        <img src={image} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>

    </div>
  );
}

export default Product;