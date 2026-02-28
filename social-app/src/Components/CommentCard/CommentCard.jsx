import { useState } from "react";
import { jwtDecode } from "jwt-decode";
import DeleteCommentButton from "../DeleteCommentButton/DeleteCommentButton";

export default function CommentCard({ comment, postCreatorId, postId }) {
  const token = localStorage.getItem("token");
  const myId = token ? jwtDecode(token).user : null;

  const [isDeleted, setIsDeleted] = useState(false);
  if (isDeleted) return null;

  const isCommentOwner =
    String(comment.commentCreator?._id) === String(myId);

  const isPostOwner =
    String(postCreatorId) === String(myId);

  const canDelete = isCommentOwner || isPostOwner;

  return (
    <div className="bg-white p-4 rounded-xl shadow space-y-3">
      <div className="flex items-center gap-2">
        <img
          src={comment.commentCreator?.photo}
          className="w-8 h-8 rounded-full"
          alt="user"
        />
        <p className="font-semibold text-sm">
          {comment.commentCreator?.name}
        </p>
      </div>

      <p className="text-gray-800">{comment.content}</p>

      {comment.image && (
        <img
          src={comment.image}
          alt="comment"
          className="w-full max-h-72 object-cover rounded-lg"
        />
      )}

      {canDelete && (
        <DeleteCommentButton
          commentId={comment._id}
          postId={postId} 
          onDeleted={() => setIsDeleted(true)}
        />
      )}
    </div>
  );
}