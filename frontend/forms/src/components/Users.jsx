import React, {useEffect,useState} from "react"
import axios from "axios"

function Users(){

  const [users,setUsers] = useState([])

  useEffect(()=>{

    async function fetchUsers(){

      const res = await axios.get("http://localhost:3000/users")

      setUsers(res.data)

    }

    fetchUsers()

  },[])

  return(

    <div>

      <h1>User List</h1>

      <table border="1">

        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Contact</th>
          </tr>
        </thead>

        <tbody>

          {users.map((u,i)=>(
            <tr key={i}>
              <td>{u.firstname} {u.lastname}</td>
              <td>{u.age}</td>
              <td>{u.contact}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>

  )
}

export default Users