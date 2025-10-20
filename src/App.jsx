import { useState } from 'react'
import './App.css'
import ButtonExample from './assets/buttons/ButtonExample';
import ImageExample from './assets/custom_img/ImageExample';


export default function App() {
function greenClick() {
alert("You clicked the green button!");
}

function redClick() {
alert("You clicked the red button!");
}

function blueClick() {
alert("You clicked the blue button!");
}

const [state, setState] = useState(false);

return (
  <div>
    <h1>Rendering Examples</h1>
      <ButtonExample
      className="green-button"
      text="Click Me"
      onClick={greenClick}
      />
      <ButtonExample
      className="red-button"
      text="Click Me"
      onClick={redClick}
      />
      <ButtonExample
      className="blue-button"
      text="Click Me"
      onClick={blueClick}
      />
      <ButtonExample
      className="fancy-button"
      text={state ? "logout" : "login" }
      onClick={() => setState(!state)}
      />     
      <br />
      <ImageExample
      src="https://www.cta.org/wp-content/uploads/2020/03/empty-classroom.jpg"
      className="example-image"
      width="300px"
      height="200px"
      />
  </div>
);
}