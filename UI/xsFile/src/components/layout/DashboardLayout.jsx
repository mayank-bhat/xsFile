import Sidebar from "./Sidebar";
import Header from "./Header";


const DashboardLayout = ({ children }) => {

    return (

        <div className="
            min-h-screen
            bg-gray-50
        ">

            {/* Sidebar */}

            <Sidebar />


            {/* Main Area */}

            <div className="
                ml-64
                min-h-screen
            ">

                {/* Header */}

                <Header />


                {/* Page Content */}

                <main className="
                    p-8
                ">

                    {children}

                </main>

            </div>

        </div>

    );

};


export default DashboardLayout;