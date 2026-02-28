import { Button, Card, CardFooter, CardHeader, Image } from "@heroui/react";
import { useContext, useRef, useState } from "react";
import { FaRegHandPointDown, FaCloudUploadAlt } from "react-icons/fa";
import { AuthUserContext } from "../../Context/AuthContextProvider/AuthContextProvider";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

export default function CreatePost() {
  const imageUpload = useRef();
  const { userData } = useContext(AuthUserContext);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);


  const { register, handleSubmit, reset } = useForm({
    defaultValues: { body: "" },
  });

  // Upload image handler
  function handelImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
  }

  // Send post function
  async function sendPost(data) {
    try {
      if (!image) {
        toast.error("Please select an image!");
        return;
      }

      const myFormData = new FormData();
      myFormData.append("body", data.body);
      myFormData.append("image", image);

      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}posts`,
        myFormData,
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        }
      );
      
      
      toast.success(response.data.message, { icon: "👏", duration: 2000,});

      // Reset inputs
      reset();
      setImage(null);
      setPreview(null);
    } catch (error) {
      console.error(error.response?.data || error.message);
      toast.error(error.response?.data?.message || "Error creating post");
    }
  }

  return (
    <Card className="w-2xl m-auto mt-5 mb-5 bg-fuchsia-200">
      {/* Toast container */}
      <Toaster position="top-right" />

      <h2 className="flex items-center gap-2 text-fuchsia-700 font-semibold text-xl mx-20 mt-2 capitalize">
        What is your mind {userData?.name}?
        <FaRegHandPointDown size={20} color="#ba68c8" />
      </h2>

      <form
        onSubmit={handleSubmit(sendPost)}
        className="flex flex-col gap-3 mx-2 mt-0"
      >
        {/* Card header */}
        <CardHeader className="flex gap-3 items-center">
          <Image
            alt=""
            className="bg-fuchsia-700"
            height={40}
            width={40}
            radius="full"
              src={userData?.photo || "https://i.pravatar.cc/150?u=a042581f4e29026704d"}
          />

          <input
            type="text"
            placeholder="what is in your Mind ?"
            className="text-md font-semibold capitalize border-2 w-lg text-fuchsia-300 p-2 rounded-2xl bg-fuchsia-100 outline-none"
            {...register("body")}
          />

          <FaCloudUploadAlt
            size={40}
            color="#ba68c8"
            onClick={() => imageUpload.current.click()}
            className="cursor-pointer"
          />
        </CardHeader>

        {/* Image preview */}
        {preview && (
          <div className="px-4">
            <Image
              src={preview}
              alt="post preview"
              radius="lg"
              className="w-full max-h-96 object-cover"
            />
             <button
             type="button"
             onClick={() => { setImage(null); setPreview(null); }}
             className="absolute top-2 right-2 bg-fuchsia-500 text-white font-semibold rounded-3xl px-2 py-1 text-sm hover:bg-fuchsia-950"
            >
             X
          </button>
          </div>
        )}

      
 

        {/* Card footer */}
        <CardFooter className="flex justify-between items-center">
          <Button
            type="submit"
            className="w-2xl font-semibold text-fuchsia-50 bg-fuchsia-950 text-xl cursor-pointer"
          >
            Create Post
          </Button>
        </CardFooter>

        {/* Hidden file input */}
        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handelImageUpload}
          ref={imageUpload}
        />
      </form>
    </Card>
  );
}

