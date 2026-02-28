import axios from "axios";

export default function DeleteCommentButton({ commentId, postId, onDeleted }) {
  const BASE_URL = import.meta.env.VITE_BASE_URL;

  const handleDelete = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const res = await axios.delete(`${BASE_URL}posts/${postId}/comments/${commentId}`, {
  headers: { Authorization: `Bearer ${token}` },
});
     console.log("postId:", postId, "commentId:", commentId);
      console.log("Delete response:", res.data);
      onDeleted();
    } catch (err) {
      console.error("Delete comment error:", err.response?.data || err.message);
    }
  };

  return (
    <button
      onClick={handleDelete}
      className="text-red-600 text-sm font-semibold hover:underline"
    >
      Delete
    </button>
  );
}