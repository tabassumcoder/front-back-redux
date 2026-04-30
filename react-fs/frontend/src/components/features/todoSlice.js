import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios';
import toast from 'react-hot-toast';
const initialState = {
    todos: [],
    loading: false,
    error: null
}
//fetch all todos
export const fetchTodos = createAsyncThunk('todo/fetchAll', async (_, ThunkApi) => {
    try {
        const res = await axios.get("http://localhost:8001/todo/getAll");
        return res.data.data
    } catch (error) {
        return ThunkApi.rejectWithValue(error.res.data)
    }
})
//add todo
export const createTodo = createAsyncThunk('todo/add', async (data, ThunkApi) => {
    try {
        const res = await axios.post("http://localhost:8001/todo/create",data);
        return res.data.data
    } catch (error) {
        return ThunkApi.rejectWithValue(error.res.data)
    }
})
//delete

export const deleteTodo = createAsyncThunk('todo/delete', async (id, ThunkApi) => {
    try {
        await axios.delete(`http://localhost:8001/todo/delete/${id}`);
        toast.success("todo deleted.")
        return id
    } catch (error) {
        return ThunkApi.rejectWithValue(error.res.data)
    }
})
//update 

export const updateTodo = createAsyncThunk('todo/update', async ({id,data}, ThunkApi) => {
    try {
        const res= await axios.put(`http://localhost:8001/todo/update/${id}`,data);
        toast.success("todo updated.")
        return res.data.data
    } catch (error) {
        return ThunkApi.rejectWithValue(error.res.data)
    }
})

const todoSlice = createSlice({
    name: "todo",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchTodos.pending, (state) => {
                state.loading = true;
            })

            .addCase(fetchTodos.fulfilled, (state, action) => {
                state.loading = false;
                state.todos = action.payload;
            })
            .addCase(fetchTodos.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            //add
            .addCase(createTodo.fulfilled, (state, action) => {
               if(action.payload){
                state.todos.push(action.payload)
               }
            })
            //delete
               .addCase(deleteTodo.fulfilled, (state, action) => {
               state.todos = state.todos.filter((item)=>item._id !==action.payload)
            })
            //update
               .addCase(updateTodo.fulfilled, (state, action) => {
               const index = state.todos.findIndex((item)=>item._id === action.payload._id)
               if(index !== -1) state.todos[index] = action.payload
            })

    },


})
export default todoSlice.reducer