import "./App.css";

function App() {
  let message = "Hi my Friend Stephen";
  if (Math.random() > 1) {
    message = "Just the Start of Steps";
  }
  return <><input type="number" min={5} max={10} /></>;
}

export default App;
//curly variable means we are about to reference a variable