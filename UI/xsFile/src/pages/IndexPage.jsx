import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
    Cloud,
    ArrowRight,
    Upload,
    Download,
    File,
    X,
    ShieldCheck,
    Zap,
    Lock,
    Check,
    Copy,
    RefreshCw
} from "lucide-react";

const Landing = () => {
    const fileInputRef = useRef(null);

    const [mode, setMode] = useState("send");
    const [selectedFile, setSelectedFile] = useState(null);
    const [transferCode, setTransferCode] = useState("");
    const [copied, setCopied] = useState(false);
    const [dragActive, setDragActive] = useState(false);

    // Generate a demo 6-digit transfer code
    const generateCode = () => {
        const code = Math.floor(100000 + Math.random() * 900000).toString();
        setTransferCode(code);
    };

    const handleFile = (file) => {
        if (!file) return;

        setSelectedFile(file);
        generateCode();
    };

    const handleFileChange = (e) => {
        const file = e.target.files?.[0];

        if (file) {
            handleFile(file);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setDragActive(false);

        const file = e.dataTransfer.files?.[0];

        if (file) {
            handleFile(file);
        }
    };

    const removeFile = () => {
        setSelectedFile(null);
        setTransferCode("");
        setCopied(false);

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const copyCode = async () => {
        if (!transferCode) return;

        await navigator.clipboard.writeText(transferCode);

        setCopied(true);

        setTimeout(() => {
            setCopied(false);
        }, 2000);
    };

    const changeMode = (newMode) => {
        setMode(newMode);
        setSelectedFile(null);
        setTransferCode("");
        setCopied(false);
    };

    return (
        <div className="min-h-screen bg-white text-slate-900">

            {/* =========================
                NAVBAR
            ========================== */}

            <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-md">

                <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">

                    {/* Logo */}

                    <Link
                        to="/"
                        className="flex items-center gap-3"
                    >
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 shadow-lg shadow-violet-200">
                            <Cloud
                                size={25}
                                strokeWidth={2.4}
                                className="text-white"
                            />
                        </div>

                        <span className="text-2xl font-bold tracking-tight">
                            xs<span className="text-violet-600">File</span>
                        </span>
                    </Link>


                    {/* Navigation */}

                    <nav className="hidden items-center gap-8 md:flex">

                        <a
                            href="#home"
                            className="text-sm font-medium text-slate-600 transition hover:text-violet-600"
                        >
                            Home
                        </a>

                        <a
                            href="#transfer"
                            className="text-sm font-medium text-slate-600 transition hover:text-violet-600"
                        >
                            Send Files
                        </a>

                        <a
                            href="#features"
                            className="text-sm font-medium text-slate-600 transition hover:text-violet-600"
                        >
                            Features
                        </a>

                    </nav>


                    {/* Auth buttons */}

                    <div className="flex items-center gap-3">

                        <Link
                            to="/login"
                            className="hidden rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 sm:block"
                        >
                            Login
                        </Link>

                        <Link
                            to="/register"
                            className="rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-violet-200 transition hover:bg-violet-700 hover:shadow-lg"
                        >
                            Register
                        </Link>

                    </div>

                </div>

            </header>


            {/* =========================
                HERO
            ========================== */}

            <main id="home">

                <section className="relative overflow-hidden">

                    {/* Background decoration */}

                    <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-violet-200/40 blur-3xl" />

                    <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-indigo-200/40 blur-3xl" />


                    <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 pb-20 pt-20 lg:grid-cols-2 lg:px-8 lg:pb-28 lg:pt-28">

                        {/* Hero content */}

                        <div>

                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-2 text-sm font-medium text-violet-700">

                                <span className="h-2 w-2 rounded-full bg-violet-600" />

                                Simple. Secure. Fast.

                            </div>


                            <h1 className="max-w-2xl text-5xl font-bold leading-tight tracking-tight text-slate-900 md:text-6xl">

                                Your files.
                                <br />

                                <span className="text-violet-600">
                                    Your cloud.
                                </span>

                                <br />

                                Your control.

                            </h1>


                            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">

                                Store, manage and securely share your files
                                from anywhere. With xsFile, sending a file
                                is as simple as sharing a code.

                            </p>


                            <div className="mt-8 flex flex-wrap gap-4">

                                <a
                                    href="#transfer"
                                    className="group flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-0.5 hover:bg-violet-700"
                                >
                                    Send a File

                                    <ArrowRight
                                        size={18}
                                        className="transition group-hover:translate-x-1"
                                    />

                                </a>


                                <Link
                                    to="/register"
                                    className="rounded-xl border border-slate-300 bg-white px-6 py-3.5 font-semibold text-slate-700 transition hover:border-violet-300 hover:bg-violet-50"
                                >
                                    Create Free Account
                                </Link>

                            </div>


                            {/* Trust indicators */}

                            <div className="mt-9 flex flex-wrap gap-6 text-sm text-slate-500">

                                <div className="flex items-center gap-2">
                                    <ShieldCheck
                                        size={18}
                                        className="text-violet-600"
                                    />
                                    Secure transfers
                                </div>

                                <div className="flex items-center gap-2">
                                    <Zap
                                        size={18}
                                        className="text-violet-600"
                                    />
                                    Fast sharing
                                </div>

                                <div className="flex items-center gap-2">
                                    <Lock
                                        size={18}
                                        className="text-violet-600"
                                    />
                                    Privacy focused
                                </div>

                            </div>

                        </div>


                        {/* Hero visual */}

                        <div className="relative">

                            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-r from-violet-200/40 to-indigo-200/40 blur-2xl" />

                            <div className="relative rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl shadow-slate-200/70">

                                <div className="rounded-2xl bg-slate-50 p-6">

                                    <div className="flex items-center justify-between">

                                        <div>
                                            <p className="text-sm font-medium text-slate-500">
                                                xsFile
                                            </p>

                                            <p className="mt-1 text-xl font-bold">
                                                File transfer
                                            </p>
                                        </div>

                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100">
                                            <Cloud
                                                className="text-violet-600"
                                                size={23}
                                            />
                                        </div>

                                    </div>


                                    <div className="mt-6 rounded-2xl border border-violet-200 bg-white p-5">

                                        <div className="flex items-center justify-between">

                                            <div className="flex items-center gap-3">

                                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100">
                                                    <File
                                                        size={21}
                                                        className="text-violet-600"
                                                    />
                                                </div>

                                                <div>
                                                    <p className="font-semibold">
                                                        Project.pdf
                                                    </p>

                                                    <p className="text-sm text-slate-500">
                                                        24.8 MB
                                                    </p>
                                                </div>

                                            </div>

                                            <Check
                                                size={20}
                                                className="text-green-500"
                                            />

                                        </div>


                                        <div className="mt-5">

                                            <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                                                Transfer code
                                            </p>

                                            <div className="mt-2 flex gap-2">

                                                {["4", "8", "2", "7", "1", "9"].map(
                                                    (number, index) => (
                                                        <div
                                                            key={index}
                                                            className="flex h-11 flex-1 items-center justify-center rounded-lg bg-violet-50 text-lg font-bold text-violet-700"
                                                        >
                                                            {number}
                                                        </div>
                                                    )
                                                )}

                                            </div>

                                        </div>

                                    </div>


                                    <div className="mt-4 flex items-center justify-center gap-2 text-sm text-slate-500">

                                        <ShieldCheck
                                            size={16}
                                            className="text-green-500"
                                        />

                                        Secure temporary transfer

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </section>


                {/* =========================
                    TRANSFER SECTION
                ========================== */}

                <section
                    id="transfer"
                    className="bg-slate-50 px-6 py-20 lg:px-8"
                >

                    <div className="mx-auto max-w-5xl">

                        <div className="mx-auto max-w-2xl text-center">

                            <p className="font-semibold text-violet-600">
                                FILE TRANSFER
                            </p>

                            <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
                                Send files without the hassle
                            </h2>

                            <p className="mt-4 text-slate-600">
                                Upload a file, get a transfer code and share
                                it with anyone. No complicated setup required.
                            </p>

                        </div>


                        {/* Transfer Card */}

                        <div className="mx-auto mt-10 max-w-2xl rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/60 sm:p-7">

                            {/* Tabs */}

                            <div className="grid grid-cols-2 rounded-xl bg-slate-100 p-1">

                                <button
                                    onClick={() => changeMode("send")}
                                    className={`flex items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold transition ${
                                        mode === "send"
                                            ? "bg-white text-violet-600 shadow-sm"
                                            : "text-slate-500 hover:text-slate-800"
                                    }`}
                                >
                                    <Upload size={18} />
                                    Send File
                                </button>


                                <button
                                    onClick={() => changeMode("receive")}
                                    className={`flex items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold transition ${
                                        mode === "receive"
                                            ? "bg-white text-violet-600 shadow-sm"
                                            : "text-slate-500 hover:text-slate-800"
                                    }`}
                                >
                                    <Download size={18} />
                                    Receive File
                                </button>

                            </div>


                            {/* SEND */}

                            {mode === "send" && (

                                <div className="mt-6">

                                    {!selectedFile ? (

                                        <>

                                            <div
                                                onDragOver={(e) => {
                                                    e.preventDefault();
                                                    setDragActive(true);
                                                }}
                                                onDragLeave={() => {
                                                    setDragActive(false);
                                                }}
                                                onDrop={handleDrop}
                                                onClick={() =>
                                                    fileInputRef.current?.click()
                                                }
                                                className={`cursor-pointer rounded-2xl border-2 border-dashed p-10 text-center transition ${
                                                    dragActive
                                                        ? "border-violet-500 bg-violet-50"
                                                        : "border-slate-300 hover:border-violet-400 hover:bg-violet-50/50"
                                                }`}
                                            >

                                                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100">
                                                    <Upload
                                                        size={28}
                                                        className="text-violet-600"
                                                    />
                                                </div>

                                                <h3 className="mt-5 text-lg font-semibold">
                                                    Drop your file here
                                                </h3>

                                                <p className="mt-2 text-sm text-slate-500">
                                                    or click to browse from your
                                                    computer
                                                </p>

                                                <p className="mt-4 text-xs text-slate-400">
                                                    Your transfer will be protected
                                                    by a temporary code.
                                                </p>

                                            </div>


                                            <input
                                                ref={fileInputRef}
                                                type="file"
                                                className="hidden"
                                                onChange={handleFileChange}
                                            />

                                        </>

                                    ) : (

                                        <div className="rounded-2xl border border-slate-200 p-5">

                                            {/* Selected file */}

                                            <div className="flex items-center justify-between">

                                                <div className="flex min-w-0 items-center gap-3">

                                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-100">
                                                        <File
                                                            size={22}
                                                            className="text-violet-600"
                                                        />
                                                    </div>

                                                    <div className="min-w-0">

                                                        <p className="truncate font-semibold">
                                                            {selectedFile.name}
                                                        </p>

                                                        <p className="text-sm text-slate-500">
                                                            {(
                                                                selectedFile.size /
                                                                1024 /
                                                                1024
                                                            ).toFixed(2)}{" "}
                                                            MB
                                                        </p>

                                                    </div>

                                                </div>


                                                <button
                                                    onClick={removeFile}
                                                    className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-500"
                                                >
                                                    <X size={19} />
                                                </button>

                                            </div>


                                            {/* Transfer code */}

                                            <div className="mt-7">

                                                <div className="flex items-center justify-between">

                                                    <div>

                                                        <p className="text-sm font-semibold">
                                                            Your transfer code
                                                        </p>

                                                        <p className="mt-1 text-xs text-slate-500">
                                                            Share this code with the
                                                            receiver.
                                                        </p>

                                                    </div>

                                                    <button
                                                        onClick={generateCode}
                                                        className="flex items-center gap-1 text-xs font-medium text-violet-600 hover:text-violet-700"
                                                    >
                                                        <RefreshCw size={14} />
                                                        Regenerate
                                                    </button>

                                                </div>


                                                <div className="mt-4 grid grid-cols-6 gap-2">

                                                    {transferCode
                                                        .split("")
                                                        .map((digit, index) => (

                                                            <div
                                                                key={index}
                                                                className="flex h-12 items-center justify-center rounded-xl bg-violet-50 text-xl font-bold text-violet-700"
                                                            >
                                                                {digit}
                                                            </div>

                                                        ))}

                                                </div>


                                                <button
                                                    onClick={copyCode}
                                                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                                                >

                                                    {copied ? (
                                                        <>
                                                            <Check
                                                                size={17}
                                                                className="text-green-500"
                                                            />
                                                            Code copied
                                                        </>
                                                    ) : (
                                                        <>
                                                            <Copy size={17} />
                                                            Copy transfer code
                                                        </>
                                                    )}

                                                </button>


                                                <button
                                                    className="mt-3 w-full rounded-xl bg-violet-600 py-3.5 font-semibold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700"
                                                >
                                                    Start Transfer
                                                </button>

                                            </div>

                                        </div>

                                    )}

                                </div>

                            )}


                            {/* RECEIVE */}

                            {mode === "receive" && (

                                <div className="mt-6">

                                    <div className="rounded-2xl border border-slate-200 p-6 text-center">

                                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100">
                                            <Download
                                                size={28}
                                                className="text-violet-600"
                                            />
                                        </div>

                                        <h3 className="mt-5 text-lg font-semibold">
                                            Enter transfer code
                                        </h3>

                                        <p className="mt-2 text-sm text-slate-500">
                                            Enter the 6-digit code shared with
                                            you to receive the file.
                                        </p>


                                        <input
                                            type="text"
                                            maxLength={6}
                                            inputMode="numeric"
                                            placeholder="000000"
                                            className="mt-6 w-full rounded-xl border border-slate-300 px-4 py-4 text-center text-2xl font-bold tracking-[0.5em] outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                                        />


                                        <button
                                            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-3.5 font-semibold text-white transition hover:bg-violet-700"
                                        >
                                            Find File
                                            <ArrowRight size={18} />
                                        </button>

                                    </div>

                                </div>

                            )}

                        </div>

                    </div>

                </section>


                {/* =========================
                    FEATURES
                ========================== */}

                <section
                    id="features"
                    className="px-6 py-20 lg:px-8"
                >

                    <div className="mx-auto max-w-7xl">

                        <div className="text-center">

                            <p className="font-semibold text-violet-600">
                                WHY xsFile
                            </p>

                            <h2 className="mt-2 text-3xl font-bold md:text-4xl">
                                Everything you need for your files
                            </h2>

                        </div>


                        <div className="mt-12 grid gap-6 md:grid-cols-3">

                            <FeatureCard
                                icon={<Zap size={23} />}
                                title="Fast File Sharing"
                                description="Send files quickly using a simple temporary transfer code."
                            />

                            <FeatureCard
                                icon={<ShieldCheck size={23} />}
                                title="Secure Transfers"
                                description="Keep your shared files protected with temporary access."
                            />

                            <FeatureCard
                                icon={<Lock size={23} />}
                                title="Private Storage"
                                description="Store and manage your files with control over who can access them."
                            />

                        </div>

                    </div>

                </section>


                {/* =========================
                    CTA
                ========================== */}

                <section className="px-6 pb-20 lg:px-8">

                    <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-br from-violet-600 to-indigo-700 px-6 py-14 text-center text-white shadow-xl sm:px-12">

                        <h2 className="text-3xl font-bold md:text-4xl">
                            Your files deserve a better home.
                        </h2>

                        <p className="mx-auto mt-4 max-w-xl text-violet-100">
                            Create your xsFile account and start storing,
                            managing and sharing your files today.
                        </p>

                        <Link
                            to="/register"
                            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-semibold text-violet-700 transition hover:bg-violet-50"
                        >
                            Get Started

                            <ArrowRight size={18} />
                        </Link>

                    </div>

                </section>

            </main>


            {/* =========================
                FOOTER
            ========================== */}

            <footer className="border-t border-slate-200 bg-slate-50">

                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row lg:px-8">

                    <div className="flex items-center gap-2">

                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600">
                            <Cloud
                                size={18}
                                className="text-white"
                            />
                        </div>

                        <span className="font-bold">
                            xs<span className="text-violet-600">File</span>
                        </span>

                    </div>

                    <p className="text-sm text-slate-500">
                        © 2026 xsFile. Secure file storage and sharing.
                    </p>

                </div>

            </footer>

        </div>
    );
};


const FeatureCard = ({ icon, title, description }) => {

    return (
        <div className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-violet-600 transition group-hover:bg-violet-600 group-hover:text-white">
                {icon}
            </div>

            <h3 className="mt-5 text-lg font-bold">
                {title}
            </h3>

            <p className="mt-2 leading-7 text-slate-600">
                {description}
            </p>

        </div>
    );
};


export default Landing;