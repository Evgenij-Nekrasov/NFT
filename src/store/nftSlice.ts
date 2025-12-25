import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import type { NFTState, NFTFromAPI } from '../types';
import { transformNFTData } from '../utils/helpers';

const initialState: NFTState = {
  items: [],
  loading: false,
  error: null,
};

export const fetchNFTs = createAsyncThunk('nft/fetchNFTs', async (_, { rejectWithValue }) => {
  try {
    const response = await axios.get<NFTFromAPI[]>(
      'https://api.coingecko.com/api/v3/nfts/list'
    );
    return transformNFTData(response.data);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      return rejectWithValue(error.message);
    }
    return rejectWithValue('Failed to fetch NFTs');
  }
});

const nftSlice = createSlice({
  name: 'nft',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchNFTs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNFTs.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchNFTs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default nftSlice.reducer;
