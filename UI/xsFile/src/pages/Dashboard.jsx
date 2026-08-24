import {
    Folder,
    File,
    HardDrive,
    Upload,
    ArrowUpRight,
    Clock3,
    Share2
} from "lucide-react";

import DashboardLayout from "../components/layout/DashboardLayout";
import Button from "../components/common/Button";


const Dashboard = () => {

    return (

        <DashboardLayout>

            {/* =========================================
                Welcome Header
            ========================================== */}

            <section className="
                flex
                flex-col
                sm:flex-row
                sm:items-center
                sm:justify-between
                gap-4
                mb-8
            ">

                <div>

                    <p className="
                        text-sm
                        font-medium
                        text-indigo-600
                        mb-1
                    ">
                        Welcome back 👋
                    </p>

                    <h1 className="
                        text-3xl
                        font-bold
                        text-gray-900
                    ">
                        Your Dashboard
                    </h1>

                    <p className="
                        mt-2
                        text-gray-500
                    ">
                        Manage your files, folders and shared
                        documents from one place.
                    </p>

                </div>


                <Button
                    type="button"
                    className="
                        flex
                        items-center
                        justify-center
                        gap-2
                        px-5
                        py-3
                    "
                >

                    <Upload size={18} />

                    Upload File

                </Button>

            </section>


            {/* =========================================
                Storage Card
            ========================================== */}

            <section className="
                bg-white
                border
                border-gray-200
                rounded-2xl
                p-6
                mb-8
                shadow-sm
            ">

                <div className="
                    flex
                    flex-col
                    sm:flex-row
                    sm:items-center
                    sm:justify-between
                    gap-4
                    mb-5
                ">

                    <div className="
                        flex
                        items-center
                        gap-4
                    ">

                        <div className="
                            w-12
                            h-12
                            bg-indigo-50
                            rounded-xl
                            flex
                            items-center
                            justify-center
                        ">

                            <HardDrive
                                size={22}
                                className="text-indigo-600"
                            />

                        </div>


                        <div>

                            <h2 className="
                                text-base
                                font-semibold
                                text-gray-900
                            ">
                                Storage
                            </h2>

                            <p className="
                                text-sm
                                text-gray-500
                                mt-1
                            ">
                                2.4 GB of 15 GB used
                            </p>

                        </div>

                    </div>


                    <div className="
                        text-left
                        sm:text-right
                    ">

                        <p className="
                            text-lg
                            font-bold
                            text-gray-900
                        ">
                            16%
                        </p>

                        <p className="
                            text-xs
                            text-gray-500
                        ">
                            storage used
                        </p>

                    </div>

                </div>


                {/* Progress bar */}

                <div className="
                    h-3
                    w-full
                    bg-gray-100
                    rounded-full
                    overflow-hidden
                ">

                    <div
                        className="
                            h-full
                            w-[16%]
                            bg-indigo-600
                            rounded-full
                            transition-all
                        "
                    />

                </div>


                <div className="
                    flex
                    justify-between
                    mt-3
                    text-xs
                    text-gray-400
                ">

                    <span>
                        0 GB
                    </span>

                    <span>
                        15 GB
                    </span>

                </div>

            </section>


            {/* =========================================
                Statistics
            ========================================== */}

            <section className="
                grid
                grid-cols-1
                sm:grid-cols-2
                lg:grid-cols-3
                gap-5
                mb-8
            ">


                {/* Files */}

                <div className="
                    bg-white
                    border
                    border-gray-200
                    rounded-2xl
                    p-5
                    shadow-sm
                    hover:shadow-md
                    transition
                ">

                    <div className="
                        flex
                        items-start
                        justify-between
                    ">

                        <div className="
                            flex
                            items-center
                            gap-3
                        ">

                            <div className="
                                w-11
                                h-11
                                bg-blue-50
                                rounded-xl
                                flex
                                items-center
                                justify-center
                            ">

                                <File
                                    size={21}
                                    className="text-blue-600"
                                />

                            </div>


                            <div>

                                <p className="
                                    text-sm
                                    text-gray-500
                                ">
                                    Total Files
                                </p>

                                <p className="
                                    mt-1
                                    text-2xl
                                    font-bold
                                    text-gray-900
                                ">
                                    0
                                </p>

                            </div>

                        </div>


                        <ArrowUpRight
                            size={18}
                            className="text-gray-300"
                        />

                    </div>

                </div>


                {/* Folders */}

                <div className="
                    bg-white
                    border
                    border-gray-200
                    rounded-2xl
                    p-5
                    shadow-sm
                    hover:shadow-md
                    transition
                ">

                    <div className="
                        flex
                        items-start
                        justify-between
                    ">

                        <div className="
                            flex
                            items-center
                            gap-3
                        ">

                            <div className="
                                w-11
                                h-11
                                bg-yellow-50
                                rounded-xl
                                flex
                                items-center
                                justify-center
                            ">

                                <Folder
                                    size={21}
                                    className="text-yellow-600"
                                />

                            </div>


                            <div>

                                <p className="
                                    text-sm
                                    text-gray-500
                                ">
                                    Folders
                                </p>

                                <p className="
                                    mt-1
                                    text-2xl
                                    font-bold
                                    text-gray-900
                                ">
                                    0
                                </p>

                            </div>

                        </div>


                        <ArrowUpRight
                            size={18}
                            className="text-gray-300"
                        />

                    </div>

                </div>


                {/* Shared */}

                <div className="
                    bg-white
                    border
                    border-gray-200
                    rounded-2xl
                    p-5
                    shadow-sm
                    hover:shadow-md
                    transition
                ">

                    <div className="
                        flex
                        items-start
                        justify-between
                    ">

                        <div className="
                            flex
                            items-center
                            gap-3
                        ">

                            <div className="
                                w-11
                                h-11
                                bg-green-50
                                rounded-xl
                                flex
                                items-center
                                justify-center
                            ">

                                <Share2
                                    size={21}
                                    className="text-green-600"
                                />

                            </div>


                            <div>

                                <p className="
                                    text-sm
                                    text-gray-500
                                ">
                                    Shared Files
                                </p>

                                <p className="
                                    mt-1
                                    text-2xl
                                    font-bold
                                    text-gray-900
                                ">
                                    0
                                </p>

                            </div>

                        </div>


                        <ArrowUpRight
                            size={18}
                            className="text-gray-300"
                        />

                    </div>

                </div>

            </section>


            {/* =========================================
                Recent Files
            ========================================== */}

            <section className="
                bg-white
                border
                border-gray-200
                rounded-2xl
                shadow-sm
            ">

                {/* Header */}

                <div className="
                    flex
                    items-center
                    justify-between
                    px-6
                    py-5
                    border-b
                    border-gray-100
                ">

                    <div className="
                        flex
                        items-center
                        gap-3
                    ">

                        <div className="
                            w-9
                            h-9
                            bg-gray-100
                            rounded-lg
                            flex
                            items-center
                            justify-center
                        ">

                            <Clock3
                                size={18}
                                className="text-gray-600"
                            />

                        </div>


                        <div>

                            <h2 className="
                                font-semibold
                                text-gray-900
                            ">
                                Recent Files
                            </h2>

                            <p className="
                                text-xs
                                text-gray-500
                                mt-0.5
                            ">
                                Your recently accessed files
                            </p>

                        </div>

                    </div>


                    <button
                        type="button"
                        className="
                            text-sm
                            font-medium
                            text-indigo-600
                            hover:text-indigo-700
                        "
                    >
                        View all
                    </button>

                </div>


                {/* Empty state */}

                <div className="
                    flex
                    flex-col
                    items-center
                    justify-center
                    py-16
                    px-6
                ">

                    <div className="
                        w-16
                        h-16
                        bg-gray-50
                        rounded-2xl
                        flex
                        items-center
                        justify-center
                        mb-4
                    ">

                        <File
                            size={30}
                            className="text-gray-300"
                        />

                    </div>


                    <h3 className="
                        text-base
                        font-semibold
                        text-gray-900
                    ">
                        No recent files
                    </h3>


                    <p className="
                        mt-1
                        text-sm
                        text-gray-500
                        text-center
                        max-w-sm
                    ">
                        Upload your first file and it will
                        appear here for quick access.
                    </p>


                    <Button
                        type="button"
                        className="
                            mt-5
                            flex
                            items-center
                            gap-2
                        "
                    >

                        <Upload size={17} />

                        Upload your first file

                    </Button>

                </div>

            </section>

        </DashboardLayout>

    );

};


export default Dashboard;