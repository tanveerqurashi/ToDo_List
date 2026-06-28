import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';
import { FaEdit } from "react-icons/fa";
import { MdAutoDelete } from "react-icons/md";


// ⇨ 'b18794e8-5d0d-417c-b361-ba38e78411b4'

function App() {

  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setshowFinished] = useState(true)


  useEffect(() => {
    let todoString = JSON.parse(localStorage.getItem("todos"))
    if (todoString) {
      let todos = JSON.parse(localStorage.getItem("todos"))
      setTodos(todos)
    }
  }, [])


  const saveToLS = (params) => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }

  const toggleFinished = (e) => {
    setshowFinished(!showFinished)
  }



  const handleEdit = (e, id) => {
    let t = todos.filter(i => i.id == id)
    setTodo(t[0].todo)

    let newTodos = todos.filter(item => {
      return item.id !== id;
    })
    setTodos(newTodos)
    saveToLS();

  }

  const handleDelete = (e, id) => {
    let newTodos = todos.filter(item => {
      return item.id !== id;
    })
    setTodos(newTodos)
    saveToLS();

  }


  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo("")
    // console.log(todos)
    saveToLS();
  }

  const handleChange = (e) => {
    setTodo(e.target.value)
  }

  const handleCheckBox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => {
      return item.id == id;
    })
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos)
    saveToLS();
  }



  return (
    <>
      <Navbar />
      <div className="mx-3 md:container md:mx-auto bg-violet-200 rounded-xl p-5 my-5 min-h-[80vh] md:w-1/2">
      <h1 className='font-bold text-center text-3xl'>iTask - Manage your todos at one place</h1>

        <div className="addtodo my-5 flex flex-col gap-4">
          <h2 className="text-2xl font-bold">Add a todo</h2>
          <div className="flex">

          <input onChange={handleChange} value={todo} type="text" className="w-full rounded-full py-2 px-2" />
          <button onClick={handleAdd} disabled={todo.length<=1} className="bg-violet-800  disabled:bg-violet-700 hover:bg-violet-950 text-white p-4 py-2 text-sm font-bold mx-3 rounded-full cursor-pointer ">Save</button>
          </div>

        </div>

        <input onChange={toggleFinished} id='show' type="checkbox" checked={showFinished} className='cursor-pointer my-4' />
        <label htmlFor="show" className='mx-2'>Show Finished</label> 
       <div className='h-[1px] bg-black opacity-40 w-[90%] my-2 mx-auto'></div>



        <h2 className="text-2xl font-bold">Your Todos</h2>

        <div className="todos">
          {todos.length === 0 && <div className='m-5'>No Todo to display</div>}
          {todos.map(item => {


            return (showFinished || !item.isCompleted) && <div key={item.id} className="todo flex  justify-between my-3">
              <div className='flex gap-4'>
                <input name={item.id} onChange={handleCheckBox} type="checkbox" checked={item.isCompleted} />
                <div className={item.isCompleted ? "line-through" : ""}>{item.todo}</div>
              </div>
              <div className="buttons flex h-full">
                <button onClick={(e) => handleEdit(e, item.id)} className="bg-violet-800 hover:bg-violet-950 text-white p-3 py-1 text-sm font-bold rounded-md mx-1"> <FaEdit /></button>
                <button onClick={(e) => { handleDelete(e, item.id) }} className="bg-violet-800 hover:bg-violet-950 text-white p-3 py-1 text-sm font-bold rounded-md mx-1"><MdAutoDelete /></button>
              </div>

            </div>
          })}
        </div>


      </div>
    </>
  )
}

export default App
