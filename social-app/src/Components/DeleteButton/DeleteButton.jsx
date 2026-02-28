import useDeletePost from "../UseDeletePost/UseDeletePost.jsx";
import { toast } from "react-hot-toast";

export default function DeleteButton({ postId, onDeleted }) {
  const { deleted, deletePost, loading } = useDeletePost(postId);

  const handleDelete = async () => {
    const ok = window.confirm("Are you sure you want to delete this post?");
    if (!ok) return;

    try {
      await deletePost();
      toast.success("Post deleted successfully ✅");
      onDeleted?.();
    } catch {
      toast.error("Failed to delete post ❌");
    }
  };

  if (deleted) return null;

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className="flex items-center gap-1 text-red-500"
    >
      {loading ? "Deleting..." : "Delete"}
    </button>
  );
}