import { useReducer, useEffect } from "react";
const loadFavourites = () => {
    try {
        const saved = localStorage.getItem("favourites");
        return saved ? JSON.parse(saved) : [];
    } catch {
        return [];
    }
};
function favouritesReducer(state, action) {
    switch (action.type) {
        case "TOGGLE_FAVOURITE": {
            const alreadyFavourited = state.includes(action.id);
            if (alreadyFavourited) {
                return state.filter((id) => id !== action.id);
            } else {
                return [...state, action.id];
            }
        }
        default:
            return state;
    }
}

function useFavourites() {
    const [favourites, dispatch] = useReducer(favouritesReducer, [], loadFavourites);
    useEffect(() => {
        localStorage.setItem("favourites", JSON.stringify(favourites));
    }, [favourites]);
    const toggleFavourite = (id) => {
        dispatch({ type: "TOGGLE_FAVOURITE", id });
    };

    return { favourites, toggleFavourite };
}

export default useFavourites;