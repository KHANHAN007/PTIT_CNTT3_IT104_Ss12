
function Menu() {
  return (
    <aside
      style={{
        width: "200px",
        background: "#f4f4f4",
        padding: "15px",
        height: "100%",
        boxSizing: "border-box",
      }}
    >
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li>Dashboard</li>
        <li>Users</li>
        <li>Settings</li>
      </ul>
    </aside>
  );
}

export default Menu;
