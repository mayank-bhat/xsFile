import api from "./api";


// ========================================
// Get Files Inside Folder
// ========================================

export const getFilesByFolder = async (
    userId,
    folderId
) => {

    return api.get(
        `/api/files/assigned/user/${userId}`,
        {
            params: {
                folderId
            }
        }
    );

};

// ========================================
// Get File Blob
// Used for Download
// ========================================

export const getFileBlob = async (fileId) => {

    const response = await api.get(
        `/api/files/download/${fileId}`,
        {
            responseType: "blob"
        }
    );

    return response.data;
};

// ========================================
// Preview File
// ========================================

export const previewFile = async (fileId) => {

    return api.get(
        `/api/files/preview/${fileId}`,
        {
            responseType: "blob"
        }
    );

};

// ========================================
// Delete File
// ========================================

export const deleteFile = async (fileId) => {

    const response = await api.delete(
        `/api/files/delete/${fileId}`
    );

    return response.data;
};

// ========================================
// Upload File
// ========================================

export const uploadFile = async (
    file,
    userId,
    folderId = null
) => {

    const formData = new FormData();

    formData.append("name", file.name);
    formData.append("userId", userId);
    formData.append("file", file);

    if (folderId !== null) {
        formData.append("folderId", folderId);
    }

    const response = await api.post(
        "/api/files/upload",
        formData
    );

    return response.data;
};