import { configureStore } from '@reduxjs/toolkit'

// Prefer createSlice over manual switch reducer when using rtk
export default configureStore({
    reducer: {
        list: (state = {todos: []}, action) => {
            switch (action.type) {
                case 'ADD_TODO': {
                    const newState = state;
                    newState.todos.push(action.payload); // Don't mutate state. Return a new array or object instead
                    return newState;
                }
                case 'REMOVE_TODO': {
                    return {
                        ...state,
                        // Prefer removing by stabe id instead of index
                        todos: state.todos.filter((t: any, index: number) => index !== action.payload), // Avoid any. Define Todo type and use it instead of any
                    };
                }
                case 'CHANGE_TODOS': {
                    return {
                        todos: action.payload, // I would recommend to use return: {...state, todos: action.payload} to keep other state properties if they are added in the future
                    };
                }
                default:
                    return state;
            }
        }
    }
})
