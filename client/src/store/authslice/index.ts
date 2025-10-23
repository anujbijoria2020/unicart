import {createAsyncThunk, createSlice} from '@reduxjs/toolkit'
import axios from 'axios';


const BACKEND_URI = import.meta.env.VITE_BACKEND_URI;

const initialState = {
    isAuthenticated: false,
    isLoading:true,
    user:null,
    error:null as string | null,
};

export const registerUser = createAsyncThunk('/auth/register',async(registerData:any,{rejectWithValue})=>{
  try{
      const response = await axios.post(`${BACKEND_URI}/api/auth/register`,registerData,{
        withCredentials:true
    });
    return response.data;
  }catch(error:any){
    return rejectWithValue(error.response?.data || error.message);
  }
})

export const loginUser = createAsyncThunk('/auth/login',async(loginData:any,{rejectWithValue})=>{
  try{
      const response = await axios.post(`${BACKEND_URI}/api/auth/login`,loginData,{
        withCredentials:true
    });
    return response.data;
  }catch(error:any){
    return rejectWithValue(error.response?.data || error.message);
  }
})

export const logOutUser = createAsyncThunk('/auth/logout',async(_,{rejectWithValue})=>{
  try{
      const response = await axios.post(`${BACKEND_URI}/api/auth/logout`,{},{
        withCredentials:true
    });
    return response.data;
  }catch(error:any){
    return rejectWithValue(error.response?.data || error.message);
  }
})

export const getLoginOtp = createAsyncThunk('auth/login',async(email:string,thunkAPI)=>{
    try{
        const res = await axios.post(`${BACKEND_URI}/api/auth/getotp`,{email});
        return res.data;
    }catch(error:any){
        return thunkAPI.rejectWithValue(error.response?.data);
    }
})

export const checkAuth = createAsyncThunk("auth/checkauth",async(_,thunkAPI)=>{
try{
        const res  = await axios.get(`${BACKEND_URI}/api/auth/check-auth`,{
        withCredentials:true,
        headers:{
            "Cache-control":"no-store,no-cache,must-revalidate,proxy-revalidate",
            Expires:'0'
        }
    });
    console.log(res);
    return res.data
}catch(error:any){
    console.log(error);
   return thunkAPI.rejectWithValue(error?.response?.data?.message || error.message);
}

})
const authslice = createSlice({
name:'auth',
initialState,
reducers:{
    setUser:()=>{
    },
},
extraReducers:(builder)=>{
    builder
    .addCase(registerUser.pending,(state)=>{
        state.isLoading = true;
        state.error = null;
    }).addCase(registerUser.fulfilled,(state,action)=>{
        state.isLoading = false;
        state.user = null;
        state.isAuthenticated = false;
    }).addCase(registerUser.rejected,(state,action)=>{
        state.isLoading = false;
        state.user = null;
        state.isAuthenticated = false;
        state.error = action.payload as string
    })
    .addCase(loginUser.pending,(state)=>{
        state.isLoading = true;
        state.error = null;
    }).addCase(loginUser.fulfilled,(state,action)=>{
      
        state.isLoading = false;
        state.user =action?.payload.success?action.payload.user : null;
        state.isAuthenticated = action.payload.success?true:false;
    }).addCase(loginUser.rejected,(state,action)=>{
        state.isLoading = false;
        state.user = null;
        state.isAuthenticated = false;
        state.error = action.payload as string
    })
    .addCase(getLoginOtp.pending,(state)=>{
        state.isLoading = true;
    })
    .addCase(getLoginOtp.fulfilled,(state)=>{
        state.isLoading =  false;
    })
    .addCase(getLoginOtp.rejected,(state,action)=>{
        state.isLoading = false; 
        state.error = action.payload as string;

    })
    .addCase(checkAuth.pending,(state)=>{
        state.isLoading = true;
    })
    .addCase(checkAuth.fulfilled,(state,action)=>{
        state.isLoading = false;
        state.user = action.payload?.success?action?.payload.user:null;
        state.isAuthenticated = action.payload.success;
    })
    .addCase(checkAuth.rejected,(state,action)=>{
        state.isAuthenticated = false;
    state.user = null;
    state.isLoading = false; 
    state.error = action.payload as string;
    }).addCase(logOutUser.pending,(state)=>{
        state.isLoading = true
    }).addCase(logOutUser.fulfilled,(state)=>{
        state.isLoading = false;
        state.user = null;
        state.isAuthenticated = false;
    });
}
})


export const {setUser} = authslice.actions;
export default authslice.reducer;
