const initialState = {
    favorites: []
};
export function reducer(state = initialState, action) {
    switch (action.type) {
        case "addfavorite":
            const exists = state.favorites.some(
                (a) => a.objectID === action.payload.objectID
            );
            if (exists) {
                return state;
            }
            return {
                ...state,
                favorites: [...state.favorites, action.payload]
            };
        case "removefavorite":
            return {
                ...state,
                favorites: state.favorites.filter(
                    (a) => a.objectID !== action.payload
                )
            };
        default:
            return state;
    }
}