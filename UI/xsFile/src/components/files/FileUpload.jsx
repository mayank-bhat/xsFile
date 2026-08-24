import {
    UploadCloud,
    X
} from "lucide-react";

import { useRef, useState } from "react";

import Button from "../common/Button";


// ========================================
// File Upload
// ========================================

const FileUpload = ({
    onUpload
}) => {

    const inputRef = useRef(null);

    const [selectedFile, setSelectedFile] =
        useState(null);


    // ====================================
    // File Selection
    // ====================================

    const handleFileChange = (e) => {

        const file = e.target.files?.[0];

        if (!file) {
            return;
        }

        setSelectedFile(file);

    };


    // ====================================
    // Upload
    // ====================================

    const handleUpload = () => {

        if (!selectedFile) {
            return;
        }

        if (onUpload) {
            onUpload(selectedFile);
        }

        setSelectedFile(null);

        if (inputRef.current) {
            inputRef.current.value = "";
        }

    };


    return (

        <div className="
            bg-white
            border
            border-gray-200
            rounded-2xl
            p-6
        ">

            <div className="
                border-2
                border-dashed
                border-gray-200
                rounded-xl
                p-8
                text-center
                hover:border-indigo-300
                transition
            ">

                <div className="
                    w-14
                    h-14
                    mx-auto
                    bg-indigo-50
                    rounded-xl
                    flex
                    items-center
                    justify-center
                ">

                    <UploadCloud
                        size={27}
                        className="text-indigo-600"
                    />

                </div>


                <h3 className="
                    mt-4
                    text-sm
                    font-semibold
                    text-gray-900
                ">
                    Upload a file
                </h3>


                <p className="
                    mt-1
                    text-xs
                    text-gray-500
                ">
                    Select a file from your computer
                </p>


                <input
                    ref={inputRef}
                    type="file"
                    className="hidden"
                    onChange={handleFileChange}
                />


                <Button
                    type="button"
                    className="mt-5"
                    onClick={() =>
                        inputRef.current?.click()
                    }
                >
                    Choose File
                </Button>


                {selectedFile && (

                    <div className="
                        mt-5
                        flex
                        items-center
                        justify-between
                        bg-gray-50
                        rounded-xl
                        p-3
                    ">

                        <div className="
                            flex
                            items-center
                            gap-3
                            min-w-0
                        ">

                            <span className="
                                text-sm
                                font-medium
                                text-gray-700
                                truncate
                            ">
                                {selectedFile.name}
                            </span>

                        </div>


                        <button
                            type="button"
                            onClick={() =>
                                setSelectedFile(null)
                            }
                            className="
                                p-1
                                text-gray-400
                                hover:text-gray-700
                            "
                        >

                            <X size={17} />

                        </button>

                    </div>

                )}


                {selectedFile && (

                    <Button
                        type="button"
                        className="mt-4 w-full"
                        onClick={handleUpload}
                    >
                        Upload
                    </Button>

                )}

            </div>

        </div>

    );

};


export default FileUpload;