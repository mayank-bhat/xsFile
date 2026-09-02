import FileCard from "./FileCard";

// ========================================
// File List
// ========================================

const FileList = ({
  files = [],
  viewMode = "grid",
  onPreview,
  onDownload,
  onShare,
  onRename,
  onDelete,
}) => {
  // ====================================
  // Empty State
  // ====================================

  if (files.length === 0) {
    return (
      <div
        className="
                flex
                flex-col
                items-center
                justify-center
                py-20
                bg-white
                border
                border-gray-200
                rounded-2xl
            "
      >
        <div
          className="
                    w-16
                    h-16
                    bg-gray-50
                    rounded-2xl
                    flex
                    items-center
                    justify-center
                    mb-4
                "
        >
          <span
            className="
                        text-2xl
                        text-gray-300
                    "
          >
            📁
          </span>
        </div>

        <h3
          className="
                    text-base
                    font-semibold
                    text-gray-900
                "
        >
          No files found
        </h3>

        <p
          className="
                    mt-1
                    text-sm
                    text-gray-500
                    text-center
                "
        >
          Upload a file to get started.
        </p>
      </div>
    );
  }

  // ====================================
  // GRID VIEW
  // ====================================

  if (viewMode === "grid") {
    return (
      <div
        className="
                grid
                grid-cols-1
                sm:grid-cols-2
                lg:grid-cols-3
                xl:grid-cols-4
                gap-5
            "
      >
        {files.map((file) => (
          <FileCard
            key={file.id}
            file={file}
            viewMode={viewMode}
            onPreview={onPreview}
            onDownload={onDownload}
            onShare={onShare}
            onRename={onRename}
            onDelete={onDelete}
          />
        ))}
      </div>
    );
  }

  // ====================================
  // LIST VIEW
  // ====================================

  return (
    <div
      className="
            flex
            flex-col
            gap-3
        "
    >
      {files.map((file) => (
        <FileCard
          key={file.id}
          file={file}
          viewMode="list"
          onPreview={onPreview}
          onDownload={onDownload}
          onShare={onShare}
          onRename={onRename}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default FileList;
