import { useEffect, useState } from "react"
import api from "../api/api"

function UserList() {
  const [users, setUsers] = useState([])

  const fetchUsers = async () => {
    const res = await api.get("/")
    setUsers(res.data)
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  const deleteUser = async (id) => {
    await api.delete(`/${id}`)
    fetchUsers()
  }

  return (
    <div>
      {users.map(user => (
        <div key={user._id}>
          {user.name} - {user.email}
          <button onClick={() => deleteUser(user._id)}>Delete</button>
        </div>
      ))}
    </div>
  )
}

export default UserList
