import { Form, Image, Input } from "@heroui/react";
import { useContext, useRef, useState } from "react";
import { AuthUserContext } from "../../Context/AuthContextProvider/AuthContextProvider";
import AppButton from "../../Shared/AppButton/AppButton";
import { axiosInterceptor } from "../../Shared/AxiosInterCeptors/AxiosInterCeptors";

export default function CreateComment({ postId, onCommentAdded }) {
  const { userData } = useContext(AuthUserContext);
  const [commentText, setCommentText] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const imageUpload = useRef();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!commentText.trim() && !image) return;

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("content", commentText);
      if (image) formData.append("image", image);

      const response = await axiosInterceptor.post(
        `posts/${postId}/comments`,
        formData
      );
     
      const newComment = response.data.data.comment;
      if (onCommentAdded) onCommentAdded(newComment);

      setCommentText("");
      setImage(null);
      setPreview(null);
    } catch (err) {
      console.error("Failed to add comment:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  return (
    <Form
      className="bg-fuchsia-300 p-4 rounded-lg space-y-3"
      onSubmit={handleSubmit}
    >
      <div className="flex items-center gap-3 w-full">
        <Image
          alt={userData?.name || "User"}
          className="bg-fuchsia-700"
          height={40}
          width={40}
          radius="full"
          src={userData?.photo}
        />

        <Input
          type="text"
          placeholder={`Enter Your Comment: ${userData?.name || "User"}`}
          className="flex-1"
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
        />

        <div
          className="cursor-pointer text-purple-700 font-bold"
          onClick={() => imageUpload.current.click()}
        >
          + Image
        </div>
      </div>

      {preview && (
        <div className="relative px-4">
          <Image
            src={preview}
            alt="comment preview"
            radius="lg"
            className="w-full max-h-60 object-cover"
          />
          <button
            type="button"
            onClick={() => {
              setImage(null);
              setPreview(null);
            }}
            className="z-2222 absolute top-0 right-2 bg-fuchsia-500 text-white font-semibold rounded-3xl px-2 py-1 text-sm hover:bg-fuchsia-950"
          >
            X
          </button>
        </div>
      )}

      <AppButton
        variant="shadow"
        type="submit"
        disabled={loading}
        className="w-full bg-fuchsia-950 font-semibold text-fuchsia-50"
      >
        {loading ? "Submitting..." : "Submit"}
      </AppButton>

      <input
        type="file"
        accept="image/*"
        className="hidden"
        ref={imageUpload}
        onChange={handleImageUpload}
      />
    </Form>
  );
}