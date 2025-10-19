import React from "react";
import Counter from "./counter";
import Timer from "./Timer";
import Apicalls from "./apicalls";
import PasswordStrength from "./passwordStrength";

function App() {
  return (
    <div>
      <Counter />
      <Timer/>
      <Apicalls/>
      <PasswordStrength/>
    </div>
  );
}

export default App;
