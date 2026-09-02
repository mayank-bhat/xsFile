import {
    File,
    FileText,
    Image,
    Video,
    Music,
    Archive,
    MoreVertical
} from "lucide-react";

import { useState } from "react";

import FileActions from "./FileActions";


// ========================================
// Get File Icon
// ========================================

const getFileIcon = (type) => {

    if (!type) {
        return File;
    }

    if (type.startsWith("image/")) {
        return Image;
    }

    if (type.startsWith("video/")) {
        return Video;
    }

    if (type.startsWith("audio/")) {
        return Music;
    }

    if (
        type.includes("zip") ||
        type.includes("rar") ||
        type.includes("7z")
    ) {
        return Archive;
    }

    if (
        type.includes("text") ||
        type.includes("pdf") ||
        type.includes("document")
    ) {
        return FileText;
    }

    return File;
};


// ========================================
// File Card
// ========================================

const FileCard = ({
    file,
    viewMode = "grid",
    onPreview,
    onDownload,
    onShare,
    onRename,
    onDelete
}) => {

const Icon = getFileIcon(
    file.contentType || file.type || "Unknown type"
);
    const [showActions, setShowActions] =
        useState(false);


    // ====================================
    // Toggle Actions
    // ====================================

    const handleMenuClick = (e) => {

        e.stopPropagation();

        setShowActions((previous) =>
            !previous
        );

    };


    // ====================================
    // Close Actions
    // ====================================

    const closeActions = () => {

        setShowActions(false);

    };


    // ====================================
    // LIST VIEW
    // ====================================

    if (viewMode === "list") {

        return (

            <div className="
                group
                bg-white
                border
                border-gray-200
                rounded-xl
                px-5
                py-4
                hover:shadow-sm
                hover:border-gray-300
                transition
            ">

                <div className="
                    flex
                    items-center
                    gap-4
                ">

                    {/* File Icon */}

                    <div className="
                        w-11
                        h-11
                        shrink-0
                        bg-indigo-50
                        rounded-xl
                        flex
                        items-center
                        justify-center
                    ">

                        <Icon
                            size={22}
                            className="text-indigo-600"
                        />

                    </div>


                    {/* File Name */}

                    <div
                        className="
                            flex-1
                            min-w-0
                            cursor-pointer
                        "
                        onDoubleClick={() =>
                            onPreview?.(file)
                        }
                    >

                        <h3
                            className="
                                text-sm
                                font-semibold
                                text-gray-900
                                truncate
                            "
                            title={file.name}
                        >
                            {file.name}
                        </h3>

                        <p className="
                            mt-1
                            text-xs
                            text-gray-500
                        ">
                            {file.type || "Unknown type"}
                        </p>

                    </div>


                    {/* Size */}

                    <div className="
                        hidden
                        sm:block
                        w-28
                        text-right
                    ">

                        <p className="
                            text-xs
                            text-gray-500
                        ">
                            {file.size || "Unknown"}
                        </p>

                    </div>


                    {/* Updated */}

                    <div className="
                        hidden
                        md:block
                        w-32
                        text-right
                    ">

                        <p className="
                            text-xs
                            text-gray-400
                        ">
                            {file.updatedAt || "Recently"}
                        </p>

                    </div>


                    {/* Actions */}

                    <div className="
                        relative
                        shrink-0
                    ">

                        <button
                            type="button"
                            onClick={handleMenuClick}
                            className="
                                p-2
                                rounded-lg
                                text-gray-400
                                hover:bg-gray-100
                                hover:text-gray-700
                                transition
                            "
                        >

                            <MoreVertical size={19} />

                        </button>


                        {showActions && (

                            <FileActions
                                file={file}
                                onPreview={() => {
                                    closeActions();
                                    onPreview?.(file);
                                }}
                                onDownload={() => {
                                    closeActions();
                                    onDownload?.(file);
                                }}
                                onShare={() => {
                                    closeActions();
                                    onShare?.(file);
                                }}
                                onRename={() => {
                                    closeActions();
                                    onRename?.(file);
                                }}
                                onDelete={() => {
                                    closeActions();
                                    onDelete?.(file);
                                }}
                            />

                        )}

                    </div>

                </div>

            </div>

        );

    }


    // ====================================
    // GRID VIEW
    // ====================================

    return (

        <div
            className="
                group
                bg-white
                border
                border-gray-200
                rounded-2xl
                p-5
                hover:shadow-md
                hover:border-gray-300
                transition
                cursor-pointer
            "
            onDoubleClick={() =>
                onPreview?.(file)
            }
        >

            {/* =================================
                Top Section
            ================================= */}

            <div className="
                flex
                items-start
                justify-between
            ">

                {/* File Icon */}

                <div className="
                    w-12
                    h-12
                    bg-indigo-50
                    rounded-xl
                    flex
                    items-center
                    justify-center
                ">

                    <Icon
                        size={24}
                        className="text-indigo-600"
                    />

                </div>


                {/* Actions */}

                <div className="
                    relative
                ">

                    <button
                        type="button"
                        onClick={handleMenuClick}
                        className="
                            p-2
                            rounded-lg
                            text-gray-400
                            hover:bg-gray-100
                            hover:text-gray-700
                            opacity-0
                            group-hover:opacity-100
                            transition
                        "
                    >

                        <MoreVertical size={19} />

                    </button>


                    {showActions && (

                        <FileActions
                            file={file}
                            onPreview={() => {
                                closeActions();
                                onPreview?.(file);
                            }}
                            onDownload={() => {
                                closeActions();
                                onDownload?.(file);
                            }}
                            onShare={() => {
                                closeActions();
                                onShare?.(file);
                            }}
                            onRename={() => {
                                closeActions();
                                onRename?.(file);
                            }}
                            onDelete={() => {
                                closeActions();
                                onDelete?.(file);
                            }}
                        />

                    )}

                </div>

            </div>


            {/* =================================
                File Information
            ================================= */}

            <div className="mt-5">

                <h3
                    className="
                        text-sm
                        font-semibold
                        text-gray-900
                        truncate
                    "
                    title={file.name}
                >
                    {file.name}
                </h3>


                <div className="
                    flex
                    items-center
                    justify-between
                    mt-2
                ">

                    <p className="
                        text-xs
                        text-gray-500
                    ">
                        {file.size || "Unknown size"}
                    </p>


                    <p className="
                        text-xs
                        text-gray-400
                    ">
                        {file.updatedAt || "Recently"}
                    </p>

                </div>

            </div>

        </div>

    );

};


export default FileCard;