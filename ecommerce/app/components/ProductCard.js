"use client";
export default function ProductCard({ product, onAdd }) {
  return (
    <div style={styles.card}>
      <img src={product.img} alt={product.name} style={styles.img} />
      <div style={styles.info}>
        <div style={{ fontWeight: "bold" }}>{product.name}</div>
        <div style={{ fontSize: "12px" }}>{product.desc}</div>
        <div style={{ fontSize: "14px", margin: "5px 0" }}>₹{product.price}</div>
        <button style={styles.button} onClick={onAdd}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

const styles = {
  card: {
    display: "flex",
    flexDirection: "row",
    backgroundColor: "#4c565eff",
    borderRadius: "10px",
    padding: "10px",
    marginBottom: "10px",
    alignItems: "center",
  },
  img: {
    width: "100px",
    height: "100px",
    borderRadius: "8px",
  },
  info: {
    marginLeft: "10px",
  },
  button: {
    backgroundColor: "#4caf50",
    color: "white",
    borderRadius: "5px",
    padding: "5px 10px",
  },
};
