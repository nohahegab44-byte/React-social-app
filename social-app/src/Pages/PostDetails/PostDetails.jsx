import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import PostCard from "../../Components/PostCard/PostCard";
import CommentCard from "../../Components/CommentCard/CommentCard";
import Skeleton from "react-loading-skeleton";
import { axiosInterceptor } from "../../Shared/AxiosInterCeptors/AxiosInterCeptors";

export default function PostDetails() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  async function fetchPost() {
    try {
      const response = await axiosInterceptor.get(`posts/${id}`);
      setPost(response.data.data.post);
    } catch (err) {
      console.error(err);
      setError("Failed to load post.");
    }
  }

  
  async function fetchCommentsAndReplies() {
    try {
      const response = await axiosInterceptor.get(
        `posts/${id}/comments?page=1&limit=10`
      );
      const commentsData = response.data.data.comments || [];

     
      const commentsWithReplies = await Promise.all(
        commentsData.map(async (comment) => {
          try {
            const repliesRes = await axiosInterceptor.get(
              `posts/${id}/comments/${comment._id}/replies?page=1&limit=5`
            );
            return {
              ...comment,
              replies: repliesRes.data.data.replies || [],
            };
          } catch {
            return { ...comment, replies: [] };
          }
        })
      );

      setComments(commentsWithReplies);
    } catch (err) {
      console.error(err);
      setError("Failed to load comments.");
    }
  }

  useEffect(() => {
    setLoading(true);
    Promise.all([fetchPost(), fetchCommentsAndReplies()]).finally(() =>
      setLoading(false)
    );
  }, []);

  if (loading)
    return (
      <div className="max-w-3xl mx-auto mt-5 space-y-5">
        <Skeleton height={400} />
        <Skeleton count={5} height={100} />
      </div>
    );

  if (error)
    return <p className="text-center text-red-600 mt-5">{error}</p>;

  return (
    <div className="max-w-3xl mx-auto mt-5 space-y-5">
      {post && <PostCard id userPost={post} />}

    
      {comments.length > 0 ? (
        comments.map((comment) => (
          <CommentCard
            key={comment._id}
            comment={comment}
            showReplies={true} 
          />
        ))
      ) : (
        <p className="text-center text-gray-400">No comments yet.</p>
      )}
    </div>
  );
}