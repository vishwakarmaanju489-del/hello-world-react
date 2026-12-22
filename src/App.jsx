import "./App.css";

function App() {
  const handleClick = () => {
    alert("Button clicked!");
  };

  return (
    <div className="container">
      <h1>HELLO WORLD</h1>
      <button onClick={handleClick}>Click Me</button>
    </div>
  );
}

export default App;