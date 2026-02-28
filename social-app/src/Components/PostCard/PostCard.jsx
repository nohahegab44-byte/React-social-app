import { useState } from "react";
import { Card, CardBody, CardFooter, CardHeader, Divider, Image } from "@heroui/react";
import { Link } from "react-router-dom";
import CommentCard from "../CommentCard/CommentCard";
import { HiMiniChatBubbleBottomCenterText } from "react-icons/hi2";
import CreateComment from "../CreateComment/CreateComment";
import PostLikesButton from "../PostLikesButton/PostLikesButton";
import DeleteButton from "../DeleteButton/DeleteButton";
 import { jwtDecode } from "jwt-decode";


export default function PostCard({ userPost, id }) {
  const [isDeleted, setIsDeleted] = useState(false);

  const {
    createdAt,
    image,
    body,
    _id,
    user,
    commentsCount = [],
    topComment,
  } = userPost;

 


  if (isDeleted) return null;
 

const token = localStorage.getItem("token");
const myId = token ? jwtDecode(token).user : null;

  return (
    <Card className="mb-6 shadow-lg bg-fuchsia-200">
      <CardHeader className="flex justify-between items-center">
        <div className="flex gap-3 items-center">
          <Image
            alt={user?.name}
            height={40}
            width={40}
            radius="full"
            src={user?.photo || "https://i.pravatar.cc/150"}
          />
          <div className="flex flex-col">
            <p className="text-md font-semibold capitalize text-fuchsia-900">
              {user?.name || "Unknown"}
            </p>
            <p className="text-small text-fuchsia-400">
              {createdAt && new Date(createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>

      {/* show delete user only */}
        {user?._id === myId && (
              <DeleteButton
               postId={_id}
                onDeleted={() => setIsDeleted(true)}
              />
             )}
      </CardHeader>

      <Divider />

      <CardBody className="text-center gap-3 font-mono text-fuchsia-900 text-lg">
        <p>{body}</p>
        {image && (
          <Image
            src={image}
            alt="post"
            radius="lg"
            className="w-3xl object-cover"
          />
        )}
      </CardBody>

      <Divider />

      <CardFooter className="flex justify-between items-center">
        <PostLikesButton postId={_id} />
        {!id && (
          <Link to={`/postDetails/${_id}`} className="text-blue-500 hover:underline">
            View Post
          </Link>
        )}
        <p className="flex items-center gap-1 font-semibold text-fuchsia-700">
          {commentsCount.length}
          <HiMiniChatBubbleBottomCenterText size={32} color="#ba68c8" />
        </p>
      </CardFooter>

      {id && commentsCount.length > 0 && (
        <CommentCard comment={topComment}  postId={_id} />
      )}

      <div className="m-7">
        <CreateComment postId={_id} />
      </div>
    </Card>
  );
}