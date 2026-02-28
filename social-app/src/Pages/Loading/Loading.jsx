import { SyncLoader } from "react-spinners";

export default function Loading() {
  return (
    <div className="bg-gray-200 fixed top-0 bottom-0 start-0 end-0 flex justify-center items-center z-50">
      <SyncLoader color="#a21caf" size="40" />
    </div>
  );
}
