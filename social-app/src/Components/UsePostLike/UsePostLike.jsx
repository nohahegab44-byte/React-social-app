
import { useState } from "react";
import axios from "axios";

export default function UsePostLike(postId, initialLikesCount, initialLiked = false) {
  const [likesCount, setLikesCount] = useState(initialLikesCount);
  const [userLiked, setUserLiked] = useState(initialLiked);

  const BASE_URL = import.meta.env.VITE_BASE_URL;
  const token = localStorage.getItem("token");

  const toggleLike = async () => {
    try {
      const { data } = await axios.put(
        `${BASE_URL}posts/${postId}/like`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUserLiked(data.data.liked);
      setLikesCount(data.data.likesCount);

    } catch (error) {
      console.error("Like error:", error.response?.data || error.message);
    }
  };

  return { likesCount, userLiked, toggleLike };
}