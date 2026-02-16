import { useState } from "react"
import api from "../api/api"

function UserForm({ refresh }) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = async () => {
    await api.post("/register", { name, email, password })
    refresh()
  }

  return (
    <div>
      <input placeholder="Name" onChange={e => setName(e.target.value)} />
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input placeholder="Password" onChange={e => setPassword(e.target.value)} />
      <button onClick={handleSubmit}>Add User</button>
    </div>
  )
}

export default UserForm
