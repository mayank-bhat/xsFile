import {
    X,
    FileText,
    File
} from "lucide-react";


// ========================================
// File Preview
// ========================================

const FilePreview = ({
    file,
    onClose
}) => {

    if (!file) {
        return null;
    }


    // ====================================
    // File Types
    // ====================================

    const isImage =
        file.type?.startsWith("image/");

    const isVideo =
        file.type?.startsWith("video/");

    const isPdf =
        file.type === "application/pdf";


    // ====================================
    // Preview Available
    // ====================================

    const canPreview =
        (isImage || isVideo || isPdf) &&
        Boolean(file.url);


    return (

        <div className="
            fixed
            inset-0
            z-[100]
            bg-black/50
            flex
            items-center
            justify-center
            p-4
        ">

            <div className="
                w-full
                max-w-5xl
                h-[90vh]
                bg-white
                rounded-2xl
                overflow-hidden
                shadow-xl
                flex
                flex-col
            ">

                {/* =================================
                    Header
                ================================= */}

                <div className="
                    shrink-0
                    flex
                    items-center
                    justify-between
                    px-6
                    py-4
                    border-b
                    border-gray-200
                    bg-white
                ">

                    <div className="
                        min-w-0
                    ">

                        <h2 className="
                            font-semibold
                            text-gray-900
                            truncate
                        ">
                            {file.name}
                        </h2>

                        <p className="
                            text-xs
                            text-gray-500
                            mt-1
                        ">
                            {file.size || "File preview"}
                        </p>

                    </div>


                    {/* Close */}

                    <button
                        type="button"
                        onClick={onClose}
                        className="
                            shrink-0
                            p-2
                            rounded-lg
                            text-gray-500
                            hover:bg-gray-100
                            hover:text-gray-700
                            transition
                        "
                    >

                        <X size={22} />

                    </button>

                </div>


                {/* =================================
                    Preview Area
                ================================= */}

                <div className="
                    flex-1
                    min-h-0
                    overflow-auto
                    bg-gray-50
                    flex
                    items-center
                    justify-center
                ">


                    {/* =================================
                        IMAGE
                    ================================= */}

                    {isImage && file.url && (

                        <div className="
                            w-full
                            h-full
                            flex
                            items-center
                            justify-center
                            p-6
                        ">

                            <img
                                src={file.url}
                                alt={file.name}
                                className="
                                    max-w-full
                                    max-h-full
                                    object-contain
                                    rounded-lg
                                "
                            />

                        </div>

                    )}

                    {/* =================================
                        VIDEO
                    ================================= */}
                    {isVideo && file.url && (

                        <video
                            src={file.url}
                            controls
                            className="
                                max-w-full
                                max-h-full
                                rounded-lg
                         "
                        />
                    )}


                    {/* =================================
                        PDF
                    ================================= */}
                    {isPdf && file.url && (

                        <iframe
                            src={file.url}
                            title={file.name}
                            className="
                                w-full
                                h-full
                                border-0
                                bg-white
                            "
                        />

                    )}


                    {/* =================================
                        NO PREVIEW URL
                    ================================= */}
                    {!canPreview && (
                        <div className="
                            text-center
                            px-6
                        ">
                            <FileText
                                size={60}
                                className="
                                    mx-auto
                                    text-gray-300
                                "
                            />
                            <h3 className="
                                mt-4
                                text-base
                                font-semibold
                                text-gray-700
                            ">
                                Preview is not available
                            </h3>
                            <p className="
                                mt-2
                                text-sm
                                text-gray-500
                            ">
                                This file does not have a
                                preview URL yet.
                            </p>
                        </div>

                    )}
                </div>
            </div>
        </div>

    );

};


export default FilePreview;