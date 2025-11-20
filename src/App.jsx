import React, { useState } from 'react'
import Taskform from './Components/Taskform'
import Tasklist from './Components/Tasklist'
import ProgressTracker from './Components/ProgressTracker'

function App() {
    const[tasks, setTasks] = useState([]);
  const addTask =(task) => {
    setTasks(task)
  }
  return (
    <div>
      <header>
        <h1>TaskPanda</h1>
        <p><i>Your Friendly Task Panda</i></p>
        </header>
        <Taskform addTask={addTask}/>
        <Tasklist />
        <ProgressTracker />
        <button> Clear All Task</button>
    </div>
  )
}

export default App

