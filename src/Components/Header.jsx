const Header = () => {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr auto",
        gap: "10px",
        alignItems: "center",
        padding: "0 20px", 
      }}
    >
      <div style={{justifySelf: "start"}}>
        <h1>E-COMMERCE</h1>
      </div>
      <div style={{justifySelf: "end" }}>
        <p style={{ fontSize: "48px", marginRight: "0px" }}>🛒</p>
      </div>
    </div>
  );
};

export default Header;
