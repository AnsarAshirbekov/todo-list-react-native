import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    todos: [],
}

export const todoSlice = createSlice({
    name: 'todos',
    initialState,
    reducers: {
        addTodo: (state, action) => {
            state.todos.unshift({
                id: `${Date.now()}-${Math.floor(Math.random() * 1000)}`,
                title: action.payload,
            });
        },
        deleteTodo: (state, action) => {
            state.todos = state.todos.filter(el => el.id !== action.payload);
        },
    },
});

export const {addTodo, deleteTodo} = todoSlice.actions

export default todoSlice.reducer