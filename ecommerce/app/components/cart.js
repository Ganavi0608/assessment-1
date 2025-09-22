"use client";
export default function Cart({ cart, onRemove }) {
  return (
    <div style={styles.container}>
      <h2>Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        cart.map((item, index) => (
          <div key={index} style={styles.item}>
            <img src={item.img} alt={item.name} style={styles.img} />
            <div style={{ flex: 1, marginLeft: "10px" }}>
              <div style={{ fontWeight: "bold" }}>{item.name}</div>
              <div>₹{item.price}</div>
            </div>
            <button style={styles.removeBtn} onClick={() => onRemove(index)}>
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: "10px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    background: "#fff3cd",
  },
  item: {
    display: "flex",
    alignItems: "center",
    borderBottom: "1px solid #ccc",
    padding: "10px 0",
  },
  img: {
    width: "50px",
    height: "50px",
    borderRadius: "5px",
  },
  removeBtn: {
    backgroundColor: "#f44336",
    color: "white",
    border: "none",
    borderRadius: "5px",
    padding: "5px 10px",
    cursor: "pointer",
  },
};

