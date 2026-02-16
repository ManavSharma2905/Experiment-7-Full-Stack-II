import { useState } from "react"
import Login from "./components/Login"
import UserForm from "./components/UserForm"
import UserList from "./components/UserList"

function App() {
  const [loggedIn, setLoggedIn] = useState(false)

  if (!loggedIn) return <Login setLoggedIn={setLoggedIn} />

  return (
    <div>
      <h1>Experiment 7 - CRUD App</h1>
      <UserForm />
      <UserList />
    </div>
  )
}

export default App
