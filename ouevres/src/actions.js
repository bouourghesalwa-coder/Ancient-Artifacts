export const addfavorite = (artifact) => ({
    type: "addfavorite",
    payload: artifact
});
export const removefavorite = (id) => ({
    type: "removefavorite",
    payload: id
});