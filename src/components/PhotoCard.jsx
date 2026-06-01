import { Heart } from "lucide-react";

function PhotoCard({ photo, isFavourited, onToggle }) {
    return (
        <div className="rounded-xl overflow-hidden shadow-md bg-white flex flex-col">
            <img
                src={`https://picsum.photos/id/${photo.id}/400/300`}
                alt={photo.author}
                className="w-full h-48 object-cover"
                loading="lazy"
            />
            <div className="p-3 flex items-center justify-between">
                <p className="text-sm font-medium text-gray-700 truncate">{photo.author}</p>
                <button
                    onClick={() => onToggle(photo.id)}
                    className="ml-2 flex-shrink-0"
                    aria-label="Toggle favourite"
                >
                    <Heart
                        size={20}
                        className={isFavourited ? "fill-red-500 text-red-500" : "text-gray-400"}
                    />
                </button>
            </div>
        </div>
    );
}

export default PhotoCard;