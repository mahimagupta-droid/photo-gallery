import { useReducer, useEffect } from "react";

// Load saved favourites from localStorage when the app first starts
const loadFavourites = () => {
    try {
        const saved = localStorage.getItem("favourites");
        return saved ? JSON.parse(saved) : [];
    } catch {
        return [];
    }
};

// The reducer: a pure function that takes current state + action, returns new state
function favouritesReducer(state, action) {
    switch (action.type) {
        case "TOGGLE_FAVOURITE": {
            const alreadyFavourited = state.includes(action.id);
            if (alreadyFavourited) {
                return state.filter((id) => id !== action.id); // remove it
            } else {
                return [...state, action.id]; // add it
            }
        }
        default:
            return state;
    }
}

function useFavourites() {
    const [favourites, dispatch] = useReducer(favouritesReducer, [], loadFavourites);

    // Whenever favourites changes, save to localStorage
    useEffect(() => {
        localStorage.setItem("favourites", JSON.stringify(favourites));
    }, [favourites]);

    const toggleFavourite = (id) => {
        dispatch({ type: "TOGGLE_FAVOURITE", id });
    };

    return { favourites, toggleFavourite };
}

export default useFavourites;