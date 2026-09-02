import {
  FolderOpen,
  Lock,
  Unlock,
  KeyRound,
  Key,
  Trash2
} from "lucide-react";

const FolderActions = ({
  folder,
  onOpen,
  onSetPassword,
  onChangePassword,
  onLock,
  onUnlock,
  onRemovePassword,
  onDelete,
  onClose
}) => {

  return (
    <div
      className="
        absolute
        right-0
        top-10
        z-50
        w-52
        bg-white
        border
        border-gray-200
        rounded-xl
        shadow-lg
        py-2
      "
      onClick={(e) => e.stopPropagation()}
    >

      {/* Open */}

      <button
        type="button"
        onClick={() => {
          onClose?.();
          onOpen?.();
        }}
        className="
          w-full
          flex
          items-center
          gap-3
          px-4
          py-2.5
          text-sm
          text-gray-700
          hover:bg-gray-50
        "
      >
        <FolderOpen size={17} />
        Open Folder
      </button>


      {/* ================================
          UNLOCKED FOLDER
          ================================ */}

      {!folder.locked && (
        <>

          <button
            type="button"
            onClick={() => {
              onClose?.();
              onSetPassword?.();
            }}
            className="
              w-full
              flex
              items-center
              gap-3
              px-4
              py-2.5
              text-sm
              text-gray-700
              hover:bg-gray-50
            "
          >
            <KeyRound size={17} />
            Set Password
          </button>


          <button
            type="button"
            onClick={() => {
              onClose?.();
              onLock?.();
            }}
            className="
              w-full
              flex
              items-center
              gap-3
              px-4
              py-2.5
              text-sm
              text-gray-700
              hover:bg-gray-50
            "
          >
            <Lock size={17} />
            Lock Folder
          </button>

        </>
      )}


      {/* ================================
          LOCKED FOLDER
          ================================ */}

      {folder.locked && (
        <>

          <button
            type="button"
            onClick={() => {
              onClose?.();
              onUnlock?.();
            }}
            className="
              w-full
              flex
              items-center
              gap-3
              px-4
              py-2.5
              text-sm
              text-gray-700
              hover:bg-gray-50
            "
          >
            <Unlock size={17} />
            Unlock Folder
          </button>


          <button
            type="button"
            onClick={() => {
              onClose?.();
              onChangePassword?.();
            }}
            className="
              w-full
              flex
              items-center
              gap-3
              px-4
              py-2.5
              text-sm
              text-gray-700
              hover:bg-gray-50
            "
          >
            <Key size={17} />
            Change Password
          </button>


          <button
            type="button"
            onClick={() => {
              onClose?.();
              onRemovePassword?.();
            }}
            className="
              w-full
              flex
              items-center
              gap-3
              px-4
              py-2.5
              text-sm
              text-gray-700
              hover:bg-gray-50
            "
          >
            <KeyRound size={17} />
            Remove Password
          </button>

        </>
      )}


      <div className="my-1 border-t border-gray-100" />


      {/* Delete */}

      <button
        type="button"
        onClick={() => {
          onClose?.();
          onDelete?.();
        }}
        className="
          w-full
          flex
          items-center
          gap-3
          px-4
          py-2.5
          text-sm
          text-red-600
          hover:bg-red-50
        "
      >
        <Trash2 size={17} />
        Delete Folder
      </button>

    </div>
  );
};

export default FolderActions;