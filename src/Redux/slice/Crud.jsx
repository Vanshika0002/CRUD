import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const AddPost = createAsyncThunk("AddPost", async(newData) => {
    const response = await fetch("http://localhost:5000/posts", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(newData),
    });
    return response.json();
});

export const GetData = createAsyncThunk("GetData", async() => {
   const response = await fetch("http://localhost:5000/posts"); 
   return response.json();
});

export const  updateData = createAsyncThunk("UpdateData", async({id, updateData}) => {
    const response = await fetch(`http://localhost:5000/posts/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(updateData),
    });
    return response.json();
});


export const  DeleteData = createAsyncThunk("DeleteData", async(id) => {
       await fetch(`http://localhost:5000/posts/${id}`, {
        method: "DELETE",
    });
    return id;
});

const postSlice = createSlice({
    name: "Posts",
    initialState: {
        data: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {

        //POSTDATA
        builder.addCase(AddPost.pending,(state) => {
            state.loading = true;
            state.error = null;
        });
          builder.addCase(AddPost.fulfilled,(state, action) => {
            state.loading = false;
            state.data.push(action.payload);
        });
          builder.addCase(AddPost.rejected,(state, action) => {
            state.loading = false;
            state.error = action.error.message;
        });
         
        //GET DATA
          builder.addCase(GetData.pending,(state) => {
            state.loading = true;
            state.error = null;
        });
          builder.addCase(GetData.fulfilled,(state, action) => {
            state.loading = false;
            state.data = action.payload;
        });
          builder.addCase(GetData.rejected,(state, action) => {
            state.loading = false;
            state.error = action.error.message;
        });

        //UPDATE DATA
           builder.addCase(updateData.pending,(state) => {
            state.loading = true;
            state.error = null;
        });
          builder.addCase(updateData.fulfilled,(state, action) => {
            state.loading = false;
          const index = state.data.findIndex((p) => p.id === action.payload.id )
          if(index !== -1){
            state.data[index] =  action.payload;
                  }
        });
          builder.addCase(updateData.rejected,(state, action) => {
            state.loading = false;
            state.error = action.error.message;
        });

        //DELETE DATA
               builder.addCase(DeleteData.pending,(state) => {
            state.loading = true;
            state.error = null;
        });
          builder.addCase(DeleteData.fulfilled,(state, action) => {
            state.loading = false;
         state.data =  state.data.filter((p) => p.id !== action.payload);
        });
          builder.addCase(DeleteData.rejected,(state, action) => {
            state.loading = false;
            state.error = action.error.message;
        });

    },

});

export default postSlice.reducer;