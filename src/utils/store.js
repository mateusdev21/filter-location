import { configureStore } from '@reduxjs/toolkit'
import locationReducer from './location'

const store = configureStore({
    reducer: {
        location: locationReducer
    }
})

const saveFilter = (state) => {
    localStorage.setItem(
        'location-filter',
        JSON.stringify({
            provinceId: state.provinceId,
            regencyId: state.regencyId,
            districtId: state.districtId
        })
    )
}

store.subscribe(() => {
    const state = store.getState().location
    saveFilter(state)
})

export default store