import {
  Folder,
  MoreVertical,
  Lock,
  Unlock
} from "lucide-react";

import { useState } from "react";

import FolderActions from "./FolderActions";

const FolderCard = ({
  folder,
  onOpen,
  onSetPassword,
  onChangePassword,
  onLock,
  onUnlock,
  onRemovePassword,
  onDelete
}) => {

  const [showActions, setShowActions] = useState(false);


  const handleMenuClick = (e) => {

    e.stopPropagation();

    setShowActions((previous) => !previous);

  };


  return (
    <div
      className="
        relative
        bg-white
        border
        border-gray-200
        rounded-2xl
        p-5
        hover:shadow-md
        hover:border-gray-300
        transition
        cursor-pointer
      "
      onDoubleClick={() => onOpen?.(folder)}
    >

      {/* =================================
          TOP
          ================================= */}

      <div className="flex items-start justify-between">

        {/* Folder icon */}

        <div
          className="
            w-12
            h-12
            bg-yellow-50
            rounded-xl
            flex
            items-center
            justify-center
          "
        >

          <Folder
            size={24}
            className="text-yellow-600"
          />

        </div>


        {/* Actions */}

        <div className="relative">

          <button
            type="button"
            onClick={handleMenuClick}
            className="
              p-2
              rounded-lg
              text-gray-400
              hover:bg-gray-100
              hover:text-gray-700
              transition
            "
          >

            <MoreVertical size={19} />

          </button>


          {showActions && (
            <FolderActions
              folder={folder}

              onOpen={() => onOpen?.(folder)}

              onSetPassword={() =>
                onSetPassword?.(folder)
              }

              onChangePassword={() =>
                onChangePassword?.(folder)
              }

              onLock={() =>
                onLock?.(folder)
              }

              onUnlock={() =>
                onUnlock?.(folder)
              }

              onRemovePassword={() =>
                onRemovePassword?.(folder)
              }

              onDelete={() =>
                onDelete?.(folder)
              }

              onClose={() =>
                setShowActions(false)
              }
            />
          )}

        </div>

      </div>


      {/* =================================
          INFORMATION
          ================================= */}

      <div className="mt-5">

        <h3
          className="
            text-sm
            font-semibold
            text-gray-900
            truncate
          "
          title={folder.name}
        >
          {folder.name}
        </h3>


        <div className="flex items-center gap-2 mt-2">

          {folder.locked ? (
            <>
              <Lock
                size={14}
                className="text-red-500"
              />

              <span
                className="
                  text-xs
                  font-medium
                  text-red-500
                "
              >
                Locked
              </span>
            </>
          ) : (
            <>
              <Unlock
                size={14}
                className="text-green-500"
              />

              <span
                className="
                  text-xs
                  font-medium
                  text-green-600
                "
              >
                Unlocked
              </span>
            </>
          )}

        </div>

      </div>

    </div>
  );
};

export default FolderCard;