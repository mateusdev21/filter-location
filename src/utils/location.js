import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

const STORAGE_KEY = 'location-filter'

const loadFilter = () => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved
        ? JSON.parse(saved)
        : { provinceId: null, regencyId: null, districtId: null }
}

export const fetchRegions = createAsyncThunk(
    'location/fetchRegions',
    async () => {
        const res = await fetch('/data/indonesia_regions.json')
        return await res.json()
    }
)

const locationSlice = createSlice({
    name: 'location',
    initialState: {
        ...loadFilter(),
        provinces: [],
        regencies: [],
        districts: [],
        loading: false
    },
    reducers: {
        setProvince: (state, action) => {
            state.provinceId = action.payload
            state.regencyId = null
            state.districtId = null
        },
        setRegency: (state, action) => {
            state.regencyId = action.payload
            state.districtId = null
        },
        setDistrict: (state, action) => {
            state.districtId = action.payload
        },
        resetLocation: (state) => {
            state.provinceId = null
            state.regencyId = null
            state.districtId = null
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchRegions.pending, (state) => {
                state.loading = true
            })
            .addCase(fetchRegions.fulfilled, (state, action) => {
                state.loading = false
                state.provinces = action.payload.provinces
                state.regencies = action.payload.regencies
                state.districts = action.payload.districts
            })
            .addCase(fetchRegions.rejected, (state) => {
                state.loading = false
            })
    }
})

export const {
    setProvince,
    setRegency,
    setDistrict,
    resetLocation
} = locationSlice.actions

export default locationSlice.reducer