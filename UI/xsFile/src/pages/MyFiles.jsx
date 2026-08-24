import {
    Files,
    Grid3X3,
    List,
    Search,
    Plus
} from "lucide-react";

import { useState } from "react";

import DashboardLayout from "../components/layout/DashboardLayout";
import FileList from "../components/files/FileList";
import FileUpload from "../components/files/FileUpload";
import FilePreview from "../components/files/FilePreview";


// ========================================
// Temporary Mock Data
// ========================================

const initialFiles = [
    {
        id: 1,
        name: "Resume.pdf",
        type: "application/pdf",
        size: "2.4 MB",
        updatedAt: "Today",
        url: ""
    },
    {
        id: 2,
        name: "Project.png",
        type: "image/png",
        size: "1.8 MB",
        updatedAt: "Yesterday",
        url: ""
    },
    {
        id: 3,
        name: "Demo.mp4",
        type: "video/mp4",
        size: "24 MB",
        updatedAt: "2 days ago",
        url: ""
    }
];


// ========================================
// My Files
// ========================================

const MyFiles = () => {

    const [files, setFiles] =
        useState(initialFiles);

    const [showUpload, setShowUpload] =
        useState(false);

    const [selectedFile, setSelectedFile] =
        useState(null);

    const [search, setSearch] =
        useState("");

    const [viewMode, setViewMode] =
         useState("grid");


    // ====================================
    // Upload
    // ====================================

    const handleUpload = (file) => {

        const newFile = {
            id: Date.now(),
            name: file.name,
            type: file.type,
            size: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
            updatedAt: "Just now",
            url: URL.createObjectURL(file)
        };

        setFiles((previous) => [
            newFile,
            ...previous
        ]);

        setShowUpload(false);

    };


    // ====================================
    // Filter
    // ====================================

    const filteredFiles = files.filter(
        (file) =>
            file.name
                .toLowerCase()
                .includes(search.toLowerCase())
    );


    return (

        <DashboardLayout>

            {/* =================================
                Header
            ================================= */}

            <div className="
                flex
                flex-col
                md:flex-row
                md:items-center
                md:justify-between
                gap-4
                mb-8
            ">

                <div>

                    <div className="
                        flex
                        items-center
                        gap-3
                    ">

                        <div className="
                            w-11
                            h-11
                            bg-indigo-50
                            rounded-xl
                            flex
                            items-center
                            justify-center
                        ">

                            <Files
                                size={22}
                                className="text-indigo-600"
                            />

                        </div>


                        <div>

                            <h1 className="
                                text-2xl
                                font-bold
                                text-gray-900
                            ">
                                My Files
                            </h1>

                            <p className="
                                text-sm
                                text-gray-500
                                mt-1
                            ">
                                Manage all your uploaded files.
                            </p>

                        </div>

                    </div>

                </div>


                <button
                    type="button"
                    onClick={() =>
                        setShowUpload(!showUpload)
                    }
                    className="
                        flex
                        items-center
                        justify-center
                        gap-2
                        px-5
                        py-3
                        bg-indigo-600
                        text-white
                        rounded-xl
                        text-sm
                        font-medium
                        hover:bg-indigo-700
                        transition
                    "
                >

                    <Plus size={18} />

                    Upload File

                </button>

            </div>


            {/* =================================
                Upload
            ================================= */}

            {showUpload && (

                <div className="mb-8">

                    <FileUpload
                        onUpload={handleUpload}
                    />

                </div>

            )}


            {/* =================================
                Search
            ================================= */}

            <div className="
                bg-white
                border
                border-gray-200
                rounded-2xl
                p-4
                mb-6
            ">

                <div className="
                    relative
                ">

                    <Search
                        size={18}
                        className="
                            absolute
                            left-4
                            top-1/2
                            -translate-y-1/2
                            text-gray-400
                        "
                    />

                    <input
                        type="text"
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                        placeholder="Search your files..."
                        className="
                            w-full
                            pl-11
                            pr-4
                            py-3
                            bg-gray-50
                            border
                            border-gray-200
                            rounded-xl
                            text-sm
                            outline-none
                            focus:ring-2
                            focus:ring-indigo-500
                        "
                    />

                </div>

            </div>


            {/* =================================
                Files Header
            ================================= */}

            <div className="
                flex
                items-center
                justify-between
                mb-5
            ">

                <div>

                    <h2 className="
                        text-lg
                        font-semibold
                        text-gray-900
                    ">
                        All Files
                    </h2>

                    <p className="
                        text-sm
                        text-gray-500
                        mt-1
                    ">
                        {filteredFiles.length} file
                        {filteredFiles.length !== 1 ? "s" : ""}
                    </p>

                </div>


                <div className="
                    flex
                    items-center
                    gap-1
                    bg-white
                    border
                    border-gray-200
                    rounded-lg
                    p-1
                ">

                    <button
                        type="button"
                        onClick={() => setViewMode("grid")}
                        className={`
                            p-2
                            rounded-md
                            ${
                                viewMode === "grid"
                                ? "bg-indigo-50 text-indigo-600"
                                : "text-gray-400 hover:bg-gray-50"
                            }
                        `}
                    >

                        <Grid3X3 size={17} />
                    </button> 

                    <button
                        type="button"
                        onClick={() => setViewMode("list")}
                        className={`
                            p-2
                            rounded-md
                            ${
                                viewMode === "list"
                                    ? "bg-indigo-50 text-indigo-600"
                                    : "text-gray-400 hover:bg-gray-50"
                            }
                        `}
                        
                    >

                        <List size={17} />

                    </button>

                </div>

            </div>


            {/* =================================
                File List
            ================================= */}

            <FileList
                files={filteredFiles}
                viewMode={viewMode}
                onMenuClick={(file) =>
                    setSelectedFile(file)
                }
            />


            {/* =================================
                Preview
            ================================= */}

            {selectedFile && (

                <FilePreview
                    file={selectedFile}
                    onClose={() =>
                        setSelectedFile(null)
                    }
                />

            )}

        </DashboardLayout>

    );

};


export default MyFiles;