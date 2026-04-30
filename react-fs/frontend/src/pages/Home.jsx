import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import MainSection from '../components/MainSection'
import axios from 'axios'
import toast from 'react-hot-toast'
import { useDispatch, useSelector } from 'react-redux'
import { createTodo, fetchTodos } from '../components/features/todoSlice'

const Home = () => {
  const [text, setText] = useState('')
  const {todos} = useSelector((state)=>state.todo)
  const dispatch = useDispatch()

  const handleTodo=()=>{
    if(!text.trim()) return 
    dispatch(createTodo({title:text}))
    setText('')
  }

  
  useEffect(() => {
    dispatch(fetchTodos())
  }, [dispatch])

  return (
    <>
      <Header />
      <div className=' flex justify-center mt-5'>
        <input type="text" placeholder='enter new title' value={text} onChange={(e) => setText(e.target.value)} />
        <button className='p-2 bg-green-500 text-white ms-2' onClick={() => handleTodo()}>Add</button>
      </div>
      <MainSection todo={todos} />

      <Footer />

    </>
  )
}

export default Home