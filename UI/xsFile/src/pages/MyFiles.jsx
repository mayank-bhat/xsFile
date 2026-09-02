import { Files, Folder, Grid3X3, List, Search, Plus } from "lucide-react";

import { useEffect, useState } from "react";

import { useAuthContext } from "../context/AuthContext";
import DashboardLayout from "../components/layout/DashboardLayout";
import FileList from "../components/files/FileList";
import FileUpload from "../components/files/FileUpload";
import FilePreview from "../components/files/FilePreview";

import {
  getRootContents,
  getFolderContents,
  verifyFolderPassword,
  setOrChangeFolderPassword,
  lockFolder,
  unlockFolder,
  removeFolderPassword,
  deleteFolder,
} from "../services/folderService";

import FolderCard from "../components/folders/FolderCard";
import FolderPasswordModal from "../components/folders/FolderPasswordModal";
import { getFileBlob, deleteFile, uploadFile, } from "../services/fileService";

// ========================================
// My Files
// ========================================

const MyFiles = () => {
  const [folders, setFolders] = useState([]);
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showUpload, setShowUpload] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState("grid");
  const [currentFolder, setCurrentFolder] = useState(null);
  const [lockedFolder, setLockedFolder] = useState(null);
  const [showUnlockModal, setShowUnlockModal] = useState(false);
  const [folderPassword, setFolderPassword] = useState("");
  const [unlockError, setUnlockError] = useState("");
  const [unlockLoading, setUnlockLoading] = useState(false);
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [passwordModalMode, setPasswordModalMode] = useState(null);
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [passwordModalLoading, setPasswordModalLoading] = useState(false);
  const [passwordModalError, setPasswordModalError] = useState("");

  const { user } = useAuthContext();

  // ====================================
  // Upload
  // ====================================

  const handleUpload = async (file) => {

  if (!file) {
    return;
  }

  if (!user?.userId) {
    setError("User information is not available.");
    return;
  }

  try {

    setLoading(true);
    setError(null);

    const uploadedFile = await uploadFile(
      file,
      user.userId,
      currentFolder?.id ?? null
    );

    console.log("File uploaded successfully:", uploadedFile);

    setFiles((previous) => [
      uploadedFile,
      ...previous,
    ]);

    setShowUpload(false);

  } catch (error) {

    console.error("File upload failed:", error);

    setError(
      error.response?.data?.message ||
      error.message ||
      "Unable to upload file."
    );

  } finally {

    setLoading(false);

  }
};

  // ====================================
  // Load Root Contents
  // ====================================

  useEffect(() => {
    const loadRootContents = async () => {
      if (!user?.userId) {
        return;
      }
      try {
        //const userId = localStorage.getItem("userId");
        setLoading(true);
        setError(null);

        const data = await getRootContents(user.userId);

        setFolders(data.folders || []);
        setFiles(data.files || []);

        setCurrentFolder(null);
      } catch (error) {
        console.error("Failed to load root contents:", error);

        setError("Unable to load your files and folders.");
      } finally {
        setLoading(false);
      }
    };

    loadRootContents();
  }, [user?.userId]);

  // ====================================
  // Open Folder
  // ====================================

  const handleOpenFolder = async (folder) => {
    if (!user?.userId) {
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const data = await getFolderContents(folder.id, user.userId);

      setFolders(data.folders || []);
      setFiles(data.files || []);

      setCurrentFolder(folder);
    } catch (error) {
      console.error("Failed to load folder contents:", error);

      setError("Unable to load folder contents.");
    } finally {
      setLoading(false);
    }
  };

  const handleFolderClick = async (folder) => {
    if (folder.locked) {
      setLockedFolder(folder);
      setFolderPassword("");
      setUnlockError("");
      setShowUnlockModal(true);
      return;
    }

    await handleOpenFolder(folder);
  };

  const openPasswordModal = (folder, mode) => {
    setSelectedFolder(folder);
    setPasswordModalMode(mode);
    setPasswordModalError("");
    setPasswordModalLoading(false);
    setPasswordModalOpen(true);
  };

  const closePasswordModal = () => {
    setPasswordModalOpen(false);
    setSelectedFolder(null);
    setPasswordModalMode(null);
    setPasswordModalError("");
    setPasswordModalLoading(false);
  };

  const handleSetFolderPassword = (folder) => {
    openPasswordModal(folder, "set");
  };

  const handleChangeFolderPassword = (folder) => {
    openPasswordModal(folder, "change");
  };

  const handleLockFolder = (folder) => {
    openPasswordModal(folder, "lock");
  };

  const handleUnlockFolderAction = (folder) => {
    openPasswordModal(folder, "unlock");
  };

  const handleRemoveFolderPassword = (folder) => {
    openPasswordModal(folder, "remove");
  };

  const handlePasswordModalSubmit = async ({
    currentPassword,
    newPassword,
    password,
  }) => {
    if (!selectedFolder || !passwordModalMode) {
      return;
    }

    try {
      setPasswordModalLoading(true);
      setPasswordModalError("");

      let response;

      switch (passwordModalMode) {
        case "set":
          response = await setOrChangeFolderPassword(
            selectedFolder.id,
            null,
            newPassword,
          );

          break;

        case "change":
          response = await setOrChangeFolderPassword(
            selectedFolder.id,
            currentPassword,
            newPassword,
          );

          break;

        case "lock":
          response = await lockFolder(selectedFolder.id, password);

          break;

        case "unlock":
          response = await unlockFolder(selectedFolder.id, password);

          break;

        case "remove":
          response = await removeFolderPassword(selectedFolder.id, password);

          break;

        default:
          return;
      }

      console.log("Folder operation successful:", response);

      /*
       * Update folder state immediately.
       */

      setFolders((previousFolders) =>
        previousFolders.map((folder) => {
          if (folder.id !== selectedFolder.id) {
            return folder;
          }

          if (passwordModalMode === "lock") {
            return {
              ...folder,
              locked: true,
            };
          }

          if (
            passwordModalMode === "unlock" ||
            passwordModalMode === "remove"
          ) {
            return {
              ...folder,
              locked: false,
            };
          }

          return folder;
        }),
      );

      closePasswordModal();
    } catch (error) {
      console.error("Folder password operation failed:", error);

      setPasswordModalError(error.message || "Something went wrong.");
    } finally {
      setPasswordModalLoading(false);
    }
  };

  // ====================================
  // Back to Root
  // ====================================

  const handleBackToRoot = async () => {
    if (!user?.userId) {
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const data = await getRootContents(user.userId);

      setFolders(data.folders || []);
      setFiles(data.files || []);

      setCurrentFolder(null);
    } catch (error) {
      console.error("Failed to load root contents:", error);

      setError("Unable to load your files and folders.");
    } finally {
      setLoading(false);
    }
  };

  const handleUnlockFolder = async (e) => {
    e.preventDefault();
    if (!lockedFolder) {
      return;
    }

    if (!folderPassword.trim()) {
      setUnlockError("Folder password is required.");
      return;
    }

    try {
      setUnlockLoading(true);
      setUnlockError("");

      await verifyFolderPassword(lockedFolder.id, folderPassword);

      const folderToOpen = lockedFolder;

      setShowUnlockModal(false);
      setLockedFolder(null);
      setFolderPassword("");
      await handleOpenFolder(folderToOpen);
    } catch (error) {
      setUnlockError(error.message || "Incorrect folder password.");
    } finally {
      setUnlockLoading(false);
    }
  };

  // ====================================
  // Preview
  // ====================================

  const handlePreview = async (file) => {
    try {
      setError(null);

      // Clean previous preview URL
      if (selectedFile?.previewUrl) {
        URL.revokeObjectURL(selectedFile.previewUrl);
      }

      setSelectedFile({
        ...file,
        previewLoading: true,
      });

      const blob = await getFileBlob(file.id);

      const previewUrl = URL.createObjectURL(blob);

      setSelectedFile({
        ...file,
        url: previewUrl,
        previewUrl: previewUrl,
        contentType: file.contentType || blob.type || "",
        type: file.contentType || blob.type || "",
        previewLoading: false,
      });
    } catch (error) {
      console.error("Failed to preview file:", error);

      setSelectedFile(null);

      setError("Unable to preview this file.");
    }
  };

  const revokePreviewUrl = () => {
    if (selectedFile?.previewUrl) {
      URL.revokeObjectURL(selectedFile.previewUrl);
    }
  };

  // ====================================
  // Download
  // ====================================

  const handleDownload = async (file) => {
    try {
      const blob = await getFileBlob(file.id);

      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = url;

      link.download = file.name || "download";

      document.body.appendChild(link);

      link.click();

      document.body.removeChild(link);

      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);

      setError("Unable to download the file.");
    }
  };

  // ====================================
  // Share
  // ====================================

  const handleShare = async (file) => {
    if (!file.url) {
      alert(
        "Sharing will be available after the file is connected to the backend.",
      );

      return;
    }

    try {
      await navigator.clipboard.writeText(file.url);

      alert("File link copied to clipboard.");
    } catch (error) {
      console.error("Share error:", error);

      alert("Unable to copy file link.");
    }
  };

  // ====================================
  // Rename
  // ====================================

  const handleRename = (file) => {
    const newName = window.prompt("Enter new file name:", file.name);

    if (!newName) {
      return;
    }

    const trimmedName = newName.trim();

    if (!trimmedName) {
      return;
    }

    setFiles((previous) =>
      previous.map((currentFile) => {
        if (currentFile.id !== file.id) {
          return currentFile;
        }

        return {
          ...currentFile,
          name: trimmedName,
          updatedAt: "Just now",
        };
      }),
    );
  };

  // ====================================
  // Delete
  // ====================================

  const handleDeleteFolder = async (folder) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${folder.name}"?`,
    );

    if (!confirmed) return;

    try {
      setError(null);
      setLoading(true);

      await deleteFolder(folder.id);

      setFolders((previous) =>
        previous.filter((currentFolder) => currentFolder.id !== folder.id),
      );
    } catch (error) {
      console.error("Failed to delete folder:", error);
      setError(error.message || "Unable to delete folder.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteFile = async (file) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${file.name}"?`,
    );

    if (!confirmed) return;

    try {
      setError(null);
      setLoading(true);

      await deleteFile(file.id);

      setFiles((previous) =>
        previous.filter((currentFile) => currentFile.id !== file.id),
      );

      if (selectedFile?.id === file.id) {
        setSelectedFile(null);
      }
    } catch (error) {
      console.error("Failed to delete file:", error);
      setError(error.message || "Unable to delete file.");
    } finally {
      setLoading(false);
    }
  };

  // ====================================
  // Filter
  // ====================================

  const filteredFiles = files.filter((file) =>
    file.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <DashboardLayout>
      {/* =================================
            Loading UI
          ================================= */}

      {loading && (
        <div className="mb-6 flex items-center justify-center py-10">
          <div className="text-sm text-gray-500">
            Loading your files and folders...
          </div>
        </div>
      )}

      {/* =================================
                Error UI
          ================================= */}

      {error && (
        <div
          className="
        mb-6
        flex
        items-start
        gap-3
        p-4
        bg-red-50
        border
        border-red-200
        rounded-xl
    "
        >
          <div className="flex-1">
            <p
              className="
                text-sm
                font-semibold
                text-red-800
            "
            >
              Something went wrong
            </p>

            <p
              className="
                text-sm
                text-red-600
                mt-1
            "
            >
              {error}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setError("")}
            className="
                text-sm
                font-medium
                text-red-600
                hover:text-red-800
            "
          >
            Dismiss
          </button>
        </div>
      )}

      {/* =================================
                Header
            ================================= */}

      <div
        className="
                flex
                flex-col
                md:flex-row
                md:items-center
                md:justify-between
                gap-4
                mb-8
            "
      >
        <div>
          <div
            className="
                        flex
                        items-center
                        gap-3
                    "
          >
            <div
              className="
                            w-11
                            h-11
                            bg-indigo-50
                            rounded-xl
                            flex
                            items-center
                            justify-center
                        "
            >
              <Files size={22} className="text-indigo-600" />
            </div>

            <div>
              <h1
                className="
                                text-2xl
                                font-bold
                                text-gray-900
                            "
              >
                My Files
              </h1>

              <p
                className="
                                text-sm
                                text-gray-500
                                mt-1
                            "
              >
                Manage all your uploaded files.
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowUpload(!showUpload)}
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
          <FileUpload onUpload={handleUpload} />
        </div>
      )}

      {/* =================================
                Search
            ================================= */}

      <div
        className="
                bg-white
                border
                border-gray-200
                rounded-2xl
                p-4
                mb-6
            "
      >
        <div
          className="
                    relative
                "
        >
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
            onChange={(e) => setSearch(e.target.value)}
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
                Breadcrumb
          ================================= */}

      <div className="flex items-center gap-2 mb-6 text-sm">
        <button
          type="button"
          onClick={handleBackToRoot}
          className="
            font-medium
            text-indigo-600
            hover:text-indigo-700
        "
        >
          My Files
        </button>

        {currentFolder && (
          <>
            <span className="text-gray-400">/</span>

            <span className="font-medium text-gray-900">
              {currentFolder.name}
            </span>
          </>
        )}
      </div>

      {/* =================================
            Temporary Folder Display
          ================================= */}

      {folders.length > 0 && (
        <div className="mb-8">
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Folders</h2>

            <p className="text-sm text-gray-500 mt-1">
              {folders.length} folder
              {folders.length !== 1 ? "s" : ""}
            </p>
          </div>
          <div
            className="
              grid
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-3
              xl:grid-cols-4
              gap-4
            "
          >
            {folders.map((folder) => (
              <FolderCard
                key={folder.id}
                folder={folder}
                onOpen={handleFolderClick}
                onSetPassword={handleSetFolderPassword}
                onChangePassword={handleChangeFolderPassword}
                onLock={handleLockFolder}
                onUnlock={handleUnlockFolderAction}
                onRemovePassword={handleRemoveFolderPassword}
                onDelete={handleDeleteFolder}
              />
            ))}
          </div>
        </div>
      )}

      {/* =================================
                Files Header
            ================================= */}

      <div
        className="
                flex
                items-center
                justify-between
                mb-5
            "
      >
        <div>
          <h2
            className="
                        text-lg
                        font-semibold
                        text-gray-900
                    "
          >
            All Files
          </h2>

          <p
            className="
                        text-sm
                        text-gray-500
                        mt-1
                    "
          >
            {filteredFiles.length} file
            {filteredFiles.length !== 1 ? "s" : ""}
          </p>
        </div>

        {/* View Toggle */}

        <div
          className="
                    flex
                    items-center
                    gap-1
                    bg-white
                    border
                    border-gray-200
                    rounded-lg
                    p-1
                "
        >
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
        onPreview={handlePreview}
        onDownload={handleDownload}
        onShare={handleShare}
        onRename={handleRename}
        onDelete={handleDeleteFile}
      />

      {/* =================================
                Preview
            ================================= */}

      {showUnlockModal && lockedFolder && (
        <div
          className="
            fixed
            inset-0
            z-[120]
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
                max-w-md
                bg-white
                rounded-2xl
                shadow-xl
                p-6
            "
          >
            <h2
              className="
                    text-xl
                    font-bold
                    text-gray-900
                "
            >
              Unlock Folder
            </h2>

            <p
              className="
                    text-sm
                    text-gray-500
                    mt-2
                "
            >
              Enter the password for{" "}
              <span className="font-medium text-gray-700">
                {lockedFolder.name}
              </span>
            </p>

            {unlockError && (
              <div
                className="
                        mt-4
                        p-3
                        bg-red-50
                        border
                        border-red-200
                        rounded-lg
                        text-sm
                        text-red-600
                    "
              >
                {unlockError}
              </div>
            )}

            <form onSubmit={handleUnlockFolder} className="mt-5">
              <input
                type="password"
                value={folderPassword}
                onChange={(e) => setFolderPassword(e.target.value)}
                placeholder="Enter folder password"
                autoFocus
                className="
                        w-full
                        px-4
                        py-3
                        border
                        border-gray-300
                        rounded-xl
                        outline-none
                        focus:ring-2
                        focus:ring-indigo-500
                    "
              />

              <div
                className="
                        flex
                        justify-end
                        gap-3
                        mt-5
                    "
              >
                <button
                  type="button"
                  onClick={() => {
                    setShowUnlockModal(false);

                    setLockedFolder(null);

                    setFolderPassword("");

                    setUnlockError("");
                  }}
                  className="
                            px-4
                            py-2.5
                            border
                            border-gray-300
                            rounded-lg
                            text-sm
                            font-medium
                            text-gray-700
                            hover:bg-gray-50
                        "
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={unlockLoading}
                  className="
                            px-4
                            py-2.5
                            bg-indigo-600
                            text-white
                            rounded-lg
                            text-sm
                            font-medium
                            hover:bg-indigo-700
                            disabled:opacity-60
                        "
                >
                  {unlockLoading ? "Unlocking..." : "Unlock"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {selectedFile && (
        <FilePreview
          file={selectedFile}
          onClose={() => {
            revokePreviewUrl();
            setSelectedFile(null);
          }}
        />
      )}

      <FolderPasswordModal
        open={passwordModalOpen}
        mode={passwordModalMode}
        folder={selectedFolder}
        loading={passwordModalLoading}
        error={passwordModalError}
        onClose={closePasswordModal}
        onSubmit={handlePasswordModalSubmit}
      />
    </DashboardLayout>
  );
};

export default MyFiles;
