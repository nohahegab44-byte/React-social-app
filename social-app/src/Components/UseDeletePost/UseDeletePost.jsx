import { useState } from "react";
import axios from "axios";
export default function useDeletePost(postId) {
  const [deleted, setDeleted] = useState(false);
  const [loading, setLoading] = useState(false);

  const BASE_URL = import.meta.env.VITE_BASE_URL;

  const deletePost = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    setLoading(true);
    try {
      await axios.delete(`${BASE_URL}posts/${postId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setDeleted(true);
    } catch (error) {
      console.error(
        "Delete error:",
        error.response?.data || error.message
      );
    } finally {
      setLoading(false);
    }
  };

  return { deleted, deletePost, loading };
}