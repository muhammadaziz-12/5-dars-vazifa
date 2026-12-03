import React from 'react'
import { useState } from 'react';
import "./App.css"

function App() {
  const [vazifa, setVazifa] = useState([
    { id: 1, name: "Vazifa 1" },
  ]);

  let [newName, setNewName] = useState("")

  function deleteVazifa(id) {
    setVazifa(vazifa.filter((item) => {
      if (item.id !== id) {
        return item
      }
    }))
  }
  function addItem() {
    setVazifa([...vazifa, {id: Date.now() , name: newName}])
  }

  return (
    <div>
      <input type="text" placeholder='vazifai kiriting' onChange={(e) => setNewName(e.target.value)}/>
      <button onClick={addItem}>Add</button>
      {
        vazifa.map((student) => (
          <div key={student.id}>
            <span>{student.name}</span>
            <button onClick={() => deleteVazifa(student.id)}>Delete</button>
          </div>
        ))
      }
    </div>
  )
}

export default App