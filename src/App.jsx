import { useState } from 'react'
import './App.css'

let masiv = [
  {
    id: 1,
    name: "Ali",
    age: 15,
    status: false
  },
  {
    id: 2,
    name: "Muhamadsodq",
    age: 23,
    status: true
  },
  {
    id: 3,
    name: "Davlat",
    age: 13,
    status: true
  }
]



function App() {
  const [user, setUser] = useState(masiv)
  const [name, setName] = useState("")
  const [age, setAge] = useState("")
  const [AgeEdit, setAgeEdit] = useState("")
  const [NameEdit, setNameEdit] = useState("")
  const [idx, setIdx] = useState("")
  const [modal, setModal] = useState(false)
  const [serch, setSerch] = useState("")
  const [status, setStatus] = useState("")

  function addUser() {
    let NewUser = {
      name: name,
      age: age,
      id: Date.now(),
      status: false
    }
    setUser([...user, NewUser])
    setName("")
    setAge("")
  }

  function del(id) {
    let delUser = user.filter((e) => e.id != id)
    setUser(delUser)
  }
  function edit(el) {
    setAgeEdit(el.age)
    setNameEdit(el.name)
    setIdx(el.id)
    setModal(true)
  }
  function editUser() {
    let newUser = user.map(e => {
      if (e.id == idx) {
        return { ...e, name: NameEdit, age: AgeEdit }
      }
      return e
    })
    setUser(newUser)
    setModal(false)
  }
  function checked(e) {
    let nen = user.map(el => {
      if (el.id == e.id) {
        return { ...el, status: !el.status }
      }
      return el
    })
    setUser(nen)
  }

  return (
    <div>
      <br /><br />
      <div className='flex'>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder='name...' />
        <input type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder='age...' />
        <button onClick={addUser}> Add </button>
      </div><br />
      {modal ? (
        <div className='flex'>
          <input value={NameEdit} onChange={(e) => setNameEdit(e.target.value)} placeholder='name...' />
          <input value={AgeEdit} onChange={(e) => setAgeEdit(e.target.value)} placeholder='age...' />
          <button onClick={editUser}>save</button>
        </div>
      ) : null
      }<br />
      <div className='flex'>
        <input type="text" onChange={(e) => setSerch(e.target.value)} placeholder='serch...' />
        <select onChange={(e) => setStatus(e.target.value)}>
          <option value="">All</option>
          <option value="true">Active</option>
          <option value="false">inActive</option>
        </select>
      </div>
      <br /><br />
      <table>
        <thead>
          <tr>
            <th className='h2'>Name</th>
            <th>Age</th>
            <th>Status</th>
            <th className='h1'>Actions</th>
          </tr>
        </thead>
        <tbody>
          {user
            .filter((e) => {
              if (status === "") return true
              if (status === "true") return e.status === true
              if (status === "false") return e.status === false
            })
            .filter((e) => e.name.toLowerCase().includes(serch.toLowerCase().trim()))
            .map((e) => {
              return (
                <tr key={e.id}>
                  <th>{e.name}</th>
                  <th>{e.age}</th>
                  <th><input type="checkbox" checked={e.status} onChange={() => checked(e)} /></th>
                  <th><button onClick={() => del(e.id)}>delete</button><button onClick={() => edit(e)}>edit</button></th>
                </tr>
              )
            })
          }
        </tbody>
      </table>
    </div>
  )
}

export default App
