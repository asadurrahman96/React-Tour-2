import "./App.css";
import Batsman from "./Batsman";

import Counter from "./Counter";

function App() {
  function handleClick() {
    alert("I am Clicked");
  }

  // Arrow function way

  const handleClick3 = () =>{
    alert('Click Hoise');

  }
// When we will calculate anything we can use this 

  const handleAdd5 = (num)=>{
    const newNum = num+5;
    alert (newNum);
  }
  return (
    <>
      <Batsman></Batsman>
      <Counter></Counter>
      <h1>Vite + React</h1>
      {/* HTML way to add event handler */}
      {/* <button onclick="handleClick()">Click Me</button> */}
      {/* React Way to add event handler */}
      <button onClick={handleClick}>Click Me</button>

      {/* another way but we will not using most of the time */}
      <button
        onClick={function handleClick() {
          alert("Click Done");
        }}
      >
        Click Koro..
      </button>

      {/* Arrow function  */}

      <button onClick={handleClick3}>Click 3</button>

      {/* Inline Arrow function */}
      <button onClick={()=>alert('Again click')}>Click 4</button>
      <button onClick={()=>handleAdd5(10)}>Click 5</button>
    </>
  );
}

export default App;
