import { X, LockKeyhole } from "lucide-react";

import { useEffect, useState } from "react";

const FolderPasswordModal = ({
  open,
  mode,
  folder,
  loading = false,
  error = "",
  onClose,
  onSubmit
}) => {

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [password, setPassword] = useState("");


  useEffect(() => {

    if (!open) {
      setCurrentPassword("");
      setNewPassword("");
      setPassword("");
    }

  }, [open]);


  if (!open || !folder) {
    return null;
  }


  const isSet = mode === "set";
  const isChange = mode === "change";
  const isLock = mode === "lock";
  const isUnlock = mode === "unlock";
  const isRemove = mode === "remove";


  let title = "Folder Password";
  let buttonText = "Continue";


  if (isSet) {
    title = "Set Folder Password";
    buttonText = "Set Password";
  }

  if (isChange) {
    title = "Change Folder Password";
    buttonText = "Change Password";
  }

  if (isLock) {
    title = "Lock Folder";
    buttonText = "Lock Folder";
  }

  if (isUnlock) {
    title = "Unlock Folder";
    buttonText = "Unlock Folder";
  }

  if (isRemove) {
    title = "Remove Folder Password";
    buttonText = "Remove Password";
  }


  const handleSubmit = (e) => {

    e.preventDefault();

    if (isSet) {

      if (!newPassword.trim()) {
        return;
      }

      onSubmit({
        newPassword
      });

      return;
    }


    if (isChange) {

      if (
        !currentPassword.trim() ||
        !newPassword.trim()
      ) {
        return;
      }

      onSubmit({
        currentPassword,
        newPassword
      });

      return;
    }


    if (
      isLock ||
      isUnlock ||
      isRemove
    ) {

      if (!password.trim()) {
        return;
      }

      onSubmit({
        password
      });

    }

  };


  return (
    <div
      className="
        fixed
        inset-0
        z-[130]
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
          overflow-hidden
        "
      >

        {/* =================================
            HEADER
            ================================= */}

        <div
          className="
            flex
            items-center
            justify-between
            px-6
            py-4
            border-b
            border-gray-200
          "
        >

          <div className="flex items-center gap-3">

            <div
              className="
                w-10
                h-10
                bg-indigo-50
                rounded-xl
                flex
                items-center
                justify-center
              "
            >
              <LockKeyhole
                size={20}
                className="text-indigo-600"
              />
            </div>

            <div>

              <h2
                className="
                  text-base
                  font-semibold
                  text-gray-900
                "
              >
                {title}
              </h2>

              <p
                className="
                  text-xs
                  text-gray-500
                  mt-1
                "
              >
                {folder.name}
              </p>

            </div>

          </div>


          <button
            type="button"
            onClick={onClose}
            className="
              p-2
              rounded-lg
              text-gray-400
              hover:bg-gray-100
              hover:text-gray-700
            "
          >
            <X size={20} />
          </button>

        </div>


        {/* =================================
            BODY
            ================================= */}

        <form
          onSubmit={handleSubmit}
          className="p-6"
        >

          {error && (
            <div
              className="
                mb-4
                p-3
                bg-red-50
                border
                border-red-200
                rounded-lg
                text-sm
                text-red-600
              "
            >
              {error}
            </div>
          )}


          {/* SET PASSWORD */}

          {isSet && (
            <div>

              <label
                className="
                  block
                  text-sm
                  font-medium
                  text-gray-700
                  mb-2
                "
              >
                New Password
              </label>

              <input
                type="password"
                value={newPassword}
                onChange={(e) =>
                  setNewPassword(e.target.value)
                }
                placeholder="Enter new password"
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

            </div>
          )}


          {/* CHANGE PASSWORD */}

          {isChange && (
            <div className="space-y-4">

              <div>

                <label
                  className="
                    block
                    text-sm
                    font-medium
                    text-gray-700
                    mb-2
                  "
                >
                  Current Password
                </label>

                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) =>
                    setCurrentPassword(e.target.value)
                  }
                  placeholder="Current password"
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

              </div>


              <div>

                <label
                  className="
                    block
                    text-sm
                    font-medium
                    text-gray-700
                    mb-2
                  "
                >
                  New Password
                </label>

                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) =>
                    setNewPassword(e.target.value)
                  }
                  placeholder="New password"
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

              </div>

            </div>
          )}


          {/* LOCK / UNLOCK / REMOVE */}

          {(isLock || isUnlock || isRemove) && (
            <div>

              <label
                className="
                  block
                  text-sm
                  font-medium
                  text-gray-700
                  mb-2
                "
              >
                Folder Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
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

            </div>
          )}


          {/* =================================
              BUTTONS
              ================================= */}

          <div
            className="
              flex
              justify-end
              gap-3
              mt-6
            "
          >

            <button
              type="button"
              onClick={onClose}
              disabled={loading}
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
                disabled:opacity-50
              "
            >
              Cancel
            </button>


            <button
              type="submit"
              disabled={loading}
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
              {loading ? "Processing..." : buttonText}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
};

export default FolderPasswordModal;