import { X, FileText, Download } from "lucide-react";
import { useEffect, useState } from "react";

const API_BASE_URL = "http://localhost:8080";

// ========================================
// File Preview
// ========================================

const FilePreview = ({ file, onClose }) => {

    const [previewUrl, setPreviewUrl] = useState(null);
    const [contentType, setContentType] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // ====================================
    // Load File
    // ====================================

    useEffect(() => {

        if (!file?.id) {
            return;
        }

        let objectUrl = null;

        const loadFile = async () => {

            try {

                setLoading(true);
                setError("");

                const response = await fetch(
                    `${API_BASE_URL}/api/files/preview/${file.id}`
                );

                if (!response.ok) {

                    throw new Error(
                        "Unable to load file."
                    );

                }

                // Get content type from backend

                const type =
                    response.headers.get("Content-Type") || "";

                setContentType(type);

                // Convert response to Blob

                const blob =
                    await response.blob();

                objectUrl =
                    URL.createObjectURL(blob);

                setPreviewUrl(objectUrl);

            } catch (error) {

                console.error(
                    "Preview error:",
                    error
                );

                setError(
                    "Unable to load this file."
                );

            } finally {

                setLoading(false);

            }

        };

        loadFile();

        // ====================================
        // Cleanup
        // ====================================

        return () => {

            if (objectUrl) {

                URL.revokeObjectURL(
                    objectUrl
                );

            }

        };

    }, [file?.id]);


    // ========================================
    // Download
    // ========================================

    const handleDownload = () => {

        if (!previewUrl) {
            return;
        }

        const link =
            document.createElement("a");

        link.href = previewUrl;

        link.download =
            file.name || "download";

        document.body.appendChild(link);

        link.click();

        document.body.removeChild(link);

    };


    // ========================================
    // File Types
    // ========================================

    const isImage =
        contentType.startsWith("image/");

    const isVideo =
        contentType.startsWith("video/");

    const isAudio =
        contentType.startsWith("audio/");

    const isPdf =
        contentType === "application/pdf";


    const canPreview =
        isImage ||
        isVideo ||
        isAudio ||
        isPdf;


    // ========================================
    // Render
    // ========================================

    return (

        <div
            className="
                fixed
                inset-0
                z-[100]
                bg-black/50
                flex
                items-center
                justify-center
                p-4
            "
        >

            <div
                className="
                    w-full
                    max-w-5xl
                    h-[90vh]
                    bg-white
                    rounded-2xl
                    overflow-hidden
                    shadow-xl
                    flex
                    flex-col
                "
            >

                {/* ============================
                    Header
                ============================ */}

                <div
                    className="
                        shrink-0
                        flex
                        items-center
                        justify-between
                        px-6
                        py-4
                        border-b
                        border-gray-200
                    "
                >

                    <div className="min-w-0">

                        <h2
                            className="
                                font-semibold
                                text-gray-900
                                truncate
                            "
                        >
                            {file.name}
                        </h2>

                        <p
                            className="
                                text-xs
                                text-gray-500
                                mt-1
                            "
                        >
                            {contentType ||
                                "File preview"}
                        </p>

                    </div>


                    <div className="flex items-center gap-2">

                        {/* Download */}

                        {previewUrl && (

                            <button
                                type="button"
                                onClick={handleDownload}
                                className="
                                    p-2
                                    rounded-lg
                                    text-gray-500
                                    hover:bg-gray-100
                                    hover:text-gray-700
                                "
                                title="Download"
                            >

                                <Download size={20} />

                            </button>

                        )}


                        {/* Close */}

                        <button
                            type="button"
                            onClick={onClose}
                            className="
                                p-2
                                rounded-lg
                                text-gray-500
                                hover:bg-gray-100
                                hover:text-gray-700
                            "
                        >

                            <X size={22} />

                        </button>

                    </div>

                </div>


                {/* ============================
                    Preview Area
                ============================ */}

                <div
                    className="
                        flex-1
                        min-h-0
                        overflow-auto
                        bg-gray-50
                        flex
                        items-center
                        justify-center
                    "
                >

                    {/* Loading */}

                    {loading && (

                        <div className="text-sm text-gray-500">

                            Loading preview...

                        </div>

                    )}


                    {/* Error */}

                    {!loading && error && (

                        <div
                            className="
                                text-center
                                px-6
                            "
                        >

                            <FileText
                                size={60}
                                className="
                                    mx-auto
                                    text-gray-300
                                "
                            />

                            <h3
                                className="
                                    mt-4
                                    text-base
                                    font-semibold
                                    text-gray-700
                                "
                            >
                                Preview failed
                            </h3>

                            <p
                                className="
                                    mt-2
                                    text-sm
                                    text-gray-500
                                "
                            >
                                {error}
                            </p>

                        </div>

                    )}


                    {/* ============================
                        IMAGE
                    ============================ */}

                    {!loading &&
                        !error &&
                        isImage &&
                        previewUrl && (

                            <img
                                src={previewUrl}
                                alt={file.name}
                                className="
                                    max-w-full
                                    max-h-full
                                    object-contain
                                    rounded-lg
                                "
                            />

                        )}


                    {/* ============================
                        VIDEO
                    ============================ */}

                    {!loading &&
                        !error &&
                        isVideo &&
                        previewUrl && (

                            <video
                                src={previewUrl}
                                controls
                                className="
                                    max-w-full
                                    max-h-full
                                    rounded-lg
                                "
                            />

                        )}


                    {/* ============================
                        AUDIO
                    ============================ */}

                    {!loading &&
                        !error &&
                        isAudio &&
                        previewUrl && (

                            <audio
                                src={previewUrl}
                                controls
                            />

                        )}


                    {/* ============================
                        PDF
                    ============================ */}

                    {!loading &&
                        !error &&
                        isPdf &&
                        previewUrl && (

                            <iframe
                                src={previewUrl}
                                title={file.name}
                                className="
                                    w-full
                                    h-full
                                    border-0
                                    bg-white
                                "
                            />

                        )}


                    {/* ============================
                        Unsupported
                    ============================ */}

                    {!loading &&
                        !error &&
                        previewUrl &&
                        !canPreview && (

                            <div
                                className="
                                    text-center
                                    px-6
                                "
                            >

                                <FileText
                                    size={60}
                                    className="
                                        mx-auto
                                        text-gray-300
                                    "
                                />

                                <h3
                                    className="
                                        mt-4
                                        text-base
                                        font-semibold
                                        text-gray-700
                                    "
                                >
                                    Preview not supported
                                </h3>

                                <p
                                    className="
                                        mt-2
                                        text-sm
                                        text-gray-500
                                    "
                                >
                                    This file type cannot be
                                    previewed in the browser.
                                </p>

                                <button
                                    type="button"
                                    onClick={handleDownload}
                                    className="
                                        mt-5
                                        inline-flex
                                        items-center
                                        gap-2
                                        px-4
                                        py-2
                                        bg-indigo-600
                                        text-white
                                        rounded-lg
                                        text-sm
                                    "
                                >

                                    <Download size={17} />

                                    Download File

                                </button>

                            </div>

                        )}

                </div>

            </div>

        </div>

    );

};

export default FilePreview;