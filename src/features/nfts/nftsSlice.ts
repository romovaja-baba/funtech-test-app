import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export interface NftItem {
    id: string;
    name: string;
}

interface NftsState {
    items: NftItem[];
    loading: boolean;
    error: string | null;
}

const initialState: NftsState = {
    items: [],
    loading: false,
    error: null,
};

export const fetchNfts = createAsyncThunk("nfts/fetchNfts", async () => {
    const response = await fetch("https://api.coingecko.com/api/v3/nfts/list");
    if (!response.ok) {
        throw new Error("Не удалось загрузить данные");
    }
    const data: NftItem[] = await response.json();
    return data;
});

const nftsSlice = createSlice({
    name: "nfts",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchNfts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchNfts.fulfilled, (state, action) => {
                state.loading = false;
                state.items = action.payload;
            })
            .addCase(fetchNfts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "Произошла ошибка";
            });
    },
});

export default nftsSlice.reducer;
