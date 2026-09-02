const API_BASE_URL = "http://localhost:8080";


// ========================================
// Get Root Folders + Files
// ========================================

export const getRootContents = async (userId) => {

    const response = await fetch(
        `${API_BASE_URL}/api/folders/unassigned/folders-files/${userId}`
    );

    if (!response.ok) {
        throw new Error(
            "Failed to load root folders and files"
        );
    }

    return response.json();
};

// ========================================
// Get Folder Contents
// ========================================

export const getFolderContents = async (folderId) => {

    const response = await fetch(
        `${API_BASE_URL}/api/folders/${folderId}/contents`
    );

    if (!response.ok) {
        throw new Error(
            "Failed to load folder contents"
        );
    }

    return response.json();
};

// ========================================
// Verify Folder Password
// ========================================

export const verifyFolderPassword = async (
    folderId,
    password
) => {

    const response = await fetch(
        `${API_BASE_URL}/api/folders/${folderId}/verify-password`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                password
            })
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Incorrect folder password"
        );
    }

    return data;
};


// ========================================
// Set / Change Folder Password
// ========================================

export const setOrChangeFolderPassword = async (
    folderId,
    currentPassword,
    newPassword
) => {

    const response = await fetch(
        `${API_BASE_URL}/api/folders/${folderId}/password`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                currentPassword,
                newPassword
            })
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message ||
            "Failed to set/change folder password"
        );
    }

    return data;
};


// ========================================
// Lock Folder
// ========================================

export const lockFolder = async (
    folderId,
    password
) => {

    const response = await fetch(
        `${API_BASE_URL}/api/folders/${folderId}/lock`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                password
            })
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Failed to lock folder"
        );
    }

    return data;
};


// ========================================
// Unlock Folder
// ========================================

export const unlockFolder = async (
    folderId,
    password
) => {

    const response = await fetch(
        `${API_BASE_URL}/api/folders/${folderId}/unlock`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                password
            })
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Failed to unlock folder"
        );
    }

    return data;
};


// ========================================
// Remove Folder Password
// ========================================

export const removeFolderPassword = async (
    folderId,
    password
) => {

    const response = await fetch(
        `${API_BASE_URL}/api/folders/${folderId}/password`,
        {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                password
            })
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message ||
            "Failed to remove folder password"
        );
    }

    return data;
};


// ========================================
// Delete Folder
// ========================================

export const deleteFolder = async (folderId) => {
  const response = await fetch(
    `${API_BASE_URL}/api/folders/delete/${folderId}`,
    {
      method: "DELETE",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to delete folder");
  }

  return data;
};