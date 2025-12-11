// CONDITIONAL RENDERING EXAMPLE

import UserGreeting from "./userGreeting.jsx";

function App() {

  return (
    <>

    <UserGreeting isLoggedIn={false} username="Adrian"/>

    </>

  )

}

export default App
