import usePostLike from "../UsePostLike/UsePostLike";


export default function PostLikesButton({ postId }) {
  const { likesCount, userLiked, toggleLike } = usePostLike(postId);

  return (
    <button
      onClick={toggleLike}
      className="flex items-center gap-1 text-red-500"
    >
      <span>{userLiked ? "❤️" : "🤍"}</span>
      <span>{likesCount}</span>
    </button>
  );
}