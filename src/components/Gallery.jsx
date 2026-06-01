import { useState, useCallback, useMemo } from "react";
import useFetchPhotos from "../hooks/useFetchPhotos";
import useFavourites from "../hooks/useFavourites";
import PhotoCard from "./PhotoCard";

function Gallery() {
    const { photos, loading, error } = useFetchPhotos();
    const { favourites, toggleFavourite } = useFavourites();
    const [searchQuery, setSearchQuery] = useState("");
    const handleSearchChange = useCallback((e) => {
        setSearchQuery(e.target.value);
    }, []);
    const filteredPhotos = useMemo(() => {
        return photos.filter((photo) =>
            photo.author.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [photos, searchQuery]);
    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center text-red-500 mt-10">
                <p className="text-lg font-semibold">Something went wrong</p>
                <p className="text-sm">{error}</p>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">Photo Gallery</h1>
            <input
                type="text"
                placeholder="Search by author..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="w-full mb-6 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            {filteredPhotos.length === 0 ? (
                <p className="text-center text-gray-500">No photos match your search.</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {filteredPhotos.map((photo) => (
                        <PhotoCard
                            key={photo.id}
                            photo={photo}
                            isFavourited={favourites.includes(photo.id)}
                            onToggle={toggleFavourite}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default Gallery;