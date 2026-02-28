
import axios from "axios";
import { useEffect, useState } from "react";
import Loading from "../Loading/Loading";
import PostCard from "../../Components/PostCard/PostCard";
import CreatePost from "../../Components/CreatePost/CreatePost";


export default function Posts() {
  const [allPosts, setAllPosts] = useState([]);

  async function getAllPosts() {
    try {
      const { data } = await axios.get(
        `${import.meta.env.VITE_BASE_URL}posts?limit=50&sort=-createdAt`,
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        }
      );
       console.log(data)
      setAllPosts(data.data.posts);
    } catch (error) {
      console.error("Error fetching posts:", error);
    }
  }

  useEffect(() => {
    getAllPosts();
  }, []);

  return (
    <>
      {allPosts.length > 0 ? (
        <div className="max-w-3xl mx-auto space-y-5 mt-5">
          <CreatePost />
          {allPosts.map((e) => (
            <PostCard key={e._id} userPost={e} />
          ))}
        </div>
      ) : (
        <Loading/>
      )}
    </>
  );
}
