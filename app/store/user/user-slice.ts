import { createSlice, PayloadAction } from "@reduxjs/toolkit";



export type User = {
    login : string,
    password : string,
}

export type UsersState = {
    users : User[],
    currentUser : User | null,
}

const loadUsers = (): User[] => {
    if (typeof window === 'undefined') return []
  return JSON.parse(localStorage.getItem("users") || "[]");
};

const loadCurrentUser = (): User | null => {
    if (typeof window === 'undefined') return null
  return JSON.parse(localStorage.getItem("currentUser") || "null");
};

const initialState : UsersState = {
    users : loadUsers(),
    currentUser: loadCurrentUser(),
}

const userLoginSlice = createSlice({
    name: 'sign',
    initialState,
    reducers : {
        initFromStorage(state = initialState, action:any) {
            state.users = action.payload.users
            state.currentUser = action.payload.currentUser
        },
        addUser(state = initialState, action:PayloadAction<User>) {
            console.log(state)
            console.log(action.payload)
            const updatedUsers = [...state.users, action.payload]
            state.users = updatedUsers;
            console.log(updatedUsers)
            localStorage.setItem("users", JSON.stringify(updatedUsers));
        },
        clearCurrentUser(state){
            state.currentUser = null
            localStorage.removeItem('currentUser')
        },
        addCurrentUser(state, action: PayloadAction<User>){
            state.currentUser = action.payload;
            localStorage.setItem("currentUser", JSON.stringify(action.payload));
        }
    }
})

export const {addUser, clearCurrentUser, addCurrentUser, initFromStorage} = userLoginSlice.actions
export default userLoginSlice.reducer