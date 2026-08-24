import {
    Download,
    Share2,
    Pencil,
    Trash2,
    Eye
} from "lucide-react";


// ========================================
// File Actions
// ========================================

const FileActions = ({
    file,
    onDownload,
    onShare,
    onRename,
    onDelete,
    onPreview
}) => {

    return (

        <div className="
            absolute
            right-0
            top-10
            z-50
            w-48
            bg-white
            border
            border-gray-200
            rounded-xl
            shadow-lg
            py-2
        ">

            {/* Preview */}

            <button
                type="button"
                onClick={() => onPreview?.(file)}
                className="
                    w-full
                    flex
                    items-center
                    gap-3
                    px-4
                    py-2.5
                    text-sm
                    text-gray-700
                    hover:bg-gray-50
                "
            >

                <Eye size={17} />

                Preview

            </button>


            {/* Download */}

            <button
                type="button"
                onClick={() => onDownload?.(file)}
                className="
                    w-full
                    flex
                    items-center
                    gap-3
                    px-4
                    py-2.5
                    text-sm
                    text-gray-700
                    hover:bg-gray-50
                "
            >

                <Download size={17} />

                Download

            </button>


            {/* Share */}

            <button
                type="button"
                onClick={() => onShare?.(file)}
                className="
                    w-full
                    flex
                    items-center
                    gap-3
                    px-4
                    py-2.5
                    text-sm
                    text-gray-700
                    hover:bg-gray-50
                "
            >

                <Share2 size={17} />

                Share

            </button>


            {/* Rename */}

            <button
                type="button"
                onClick={() => onRename?.(file)}
                className="
                    w-full
                    flex
                    items-center
                    gap-3
                    px-4
                    py-2.5
                    text-sm
                    text-gray-700
                    hover:bg-gray-50
                "
            >

                <Pencil size={17} />

                Rename

            </button>


            <div className="
                border-t
                border-gray-100
                my-1
            " />


            {/* Delete */}

            <button
                type="button"
                onClick={() => onDelete?.(file)}
                className="
                    w-full
                    flex
                    items-center
                    gap-3
                    px-4
                    py-2.5
                    text-sm
                    text-red-600
                    hover:bg-red-50
                "
            >

                <Trash2 size={17} />

                Delete

            </button>

        </div>

    );

};


export default FileActions;