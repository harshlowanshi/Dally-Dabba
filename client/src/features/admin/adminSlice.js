import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import adminServece from "./adminServece";

const adminSlice = createSlice({
    name :"admin",
    initialState:{
        users:[],
        allOrders:[],
        allRatings:[],
        allMeals:[],
        adminLoading:false,
        adminSuccess:false,
        adminError:false,
        adminErrorMessage:"",
    },
    reducers:{},
    extraReducers:builder=>{
        builder 
        .addCase(getAllUser.pending , (state , action)=>{
            state.adminLoading = true
            state.adminSuccess = false
            state.adminError=false
        })
        .addCase(getAllUser.fulfilled , (state , action)=>{
            state.adminLoading = false
            state.adminSuccess = true
            state.users= action.payload
            state.adminError=false
        })
        .addCase(getAllUser.rejected , (state , action)=>{
            state.adminLoading = false
            state.adminSuccess = false
            state.adminError=true
            state.adminErrorMessage = action.payload
        })
    .addCase(getAllOrders.pending , (state , action)=>{
            state.adminLoading = true
            state.adminSuccess = false
            state.adminError=false
        })
        .addCase(getAllOrders.fulfilled , (state , action)=>{
            state.adminLoading = false
            state.adminSuccess = true
            state.allOrders= action.payload
            state.adminError=false
        })
        .addCase(getAllOrders.rejected , (state , action)=>{
            state.adminLoading = false
            state.adminSuccess = false
            state.adminError=true
            state.adminErrorMessage = action.payload
        })
    
    .addCase(getAllRating.pending , (state , action)=>{
            state.adminLoading = true
            state.adminSuccess = false
            state.adminError=false
        })
        .addCase(getAllRating.fulfilled , (state , action)=>{
            state.adminLoading = false
            state.adminSuccess = true
            state.allRatings= action.payload
            state.adminError=false
        })
        .addCase(getAllRating.rejected , (state , action)=>{
            state.adminLoading = false
            state.adminSuccess = false
            state.adminError=true
            state.adminErrorMessage = action.payload
        })
    
    .addCase(getAllMeals.pending , (state , action)=>{
            state.adminLoading = true
            state.adminSuccess = false
            state.adminError=false
        })
        .addCase(getAllMeals.fulfilled , (state , action)=>{
            state.adminLoading = false
            state.adminSuccess = true
            state.allMeals= action.payload
            state.adminError=false
        })
        .addCase(getAllMeals.rejected , (state , action)=>{
            state.adminLoading = false
            state.adminSuccess = false
            state.adminError=true
            state.adminErrorMessage = action.payload
        })
    }

})

export default adminSlice.reducer


export const getAllUser = createAsyncThunk("ADMIN/FATCH/USERS" , async(_,thunkAPI)=>{
    let token = thunkAPI.getState().auth.user.token
    try {
        return await adminServece.fatchAllUser(token)
    } catch (error) {
        const message  = error.message
        return thunkAPI.rejectWithValue(message)
    }
})

// getOrders

export const getAllOrders = createAsyncThunk("ADMIN/FATCH/ORDERS" , async(_,thunkAPI)=>{
    let token = thunkAPI.getState().auth.user.token
    try {
        return await adminServece.fatchAllOrders(token)
    } catch (error) {
        const message  = error.message
        return thunkAPI.rejectWithValue(message)
    }
})



// getReting
export const getAllRating = createAsyncThunk("ADMIN/FATCH/RATING" , async(_,thunkAPI)=>{
    let token = thunkAPI.getState().auth.user.token
    try {
        return await adminServece.fatchAllRating(token)
    } catch (error) {
        const message  = error.message
        return thunkAPI.rejectWithValue(message)
    }
})

// getAllMeals
export const getAllMeals = createAsyncThunk("ADMIN/FATCH/MEALS" , async(_,thunkAPI)=>{
    let token = thunkAPI.getState().auth.user.token
    try {
        return await adminServece.fatchAllMeals(token)
    } catch (error) {
        const message  = error.message
        return thunkAPI.rejectWithValue(message)
    }
})
