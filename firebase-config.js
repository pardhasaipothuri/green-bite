// Firebase credentials for greenbitecloud + Cloudinary unsigned upload config
export const FIREBASE_CONFIG = {
  apiKey: "AIzaSyDe7T7jXsFefyCAx8uoILlt9j-pmUm6w2I",
  authDomain: "greenbitecloud.firebaseapp.com",
  projectId: "greenbitecloud",
  storageBucket: "greenbitecloud.firebasestorage.app",
  messagingSenderId: "436143002085",
  appId: "1:436143002085:web:1893ab332806bbf29f9f0c"
};

export const CLOUDINARY_CONFIG = {
  cloudName: "nuutknan",
  uploadPreset: "greenbite_unsigned" // Replace with the exact Unsigned preset name you saved
};

export async function uploadToCloudinary(file) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", CLOUDINARY_CONFIG.uploadPreset);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUDINARY_CONFIG.cloudName}/image/upload`,
    { method: "POST", body: formData }
  );

  if (!res.ok) {
    let details = "";
    try {
      const errData = await res.json();
      details = errData?.error?.message ? `: ${errData.error.message}` : "";
    } catch (_) {
      // Ignore non-JSON error responses
    }
    throw new Error(`Cloudinary upload failed${details}`);
  }

  const data = await res.json();
  return data.secure_url;
}
