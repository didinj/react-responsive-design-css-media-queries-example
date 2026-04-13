import "./App.css";

function App() {
  return (
    <div className="dashboard">
      <header className="header">
        <h1>React Responsive Dashboard</h1>
      </header>

      <aside className="sidebar">
        <nav>
          <p>Dashboard</p>
          <p>Users</p>
          <p>Reports</p>
          <p>Settings</p>
        </nav>
      </aside>

      <main className="content">
        <div className="card">Card 1</div>
        <div className="card">Card 2</div>
        <div className="card">Card 3</div>
        <div className="card">Card 4</div>
      </main>

      <footer className="footer">Copyright © 2026 Djamware</footer>
    </div>
  );
}

export default App;
