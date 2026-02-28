import {
  Avatar,
  Button,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenu,
  NavbarMenuItem,
  NavbarMenuToggle,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  toast,
} from "@heroui/react";
import { LikeShapes } from "iconsax-reactjs";
import { useContext, useState, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import { AuthUserContext } from "../../Context/AuthContextProvider/AuthContextProvider";
import axios from "axios";
import Loading from "../../Pages/Loading/Loading";

export default function AppNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { token, userData, setUserData, logout } = useContext(AuthUserContext);

  const fileInputRef = useRef(null);
  const [isUploading, setIsUploading] = useState(false);


  const handleFileChange = async (e) => {
  const file = e.target.files[0];
  if (!file) return;


  const reader = new FileReader();
  reader.onloadend = () => {
    setUserData(prev => ({ ...prev, photo: reader.result }));
  };
  reader.readAsDataURL(file);

 
  const formData = new FormData();
  formData.append("photo", file);

  setIsUploading(true);
  try {
    const res = await axios.put(
      `${import.meta.env.VITE_BASE_URL}users/upload-photo`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );

    setUserData(prev => ({
      ...prev,
      photo: `${res.data.data.avatar}?t=${Date.now()}`
    }));

    toast.success(res.data.message || "Profile updated!");
  } catch (err) {
    console.error(err);
    toast.error(err.response?.data?.error || "Failed to upload avatar");
  } finally {
    setIsUploading(false); 
  }
};


  return (
    <Navbar className="bg-fuchsia-200 py-1">
      {/* Mobile Toggle */}
      <NavbarContent className="sm:hidden" justify="start">
        <NavbarMenuToggle aria-label={isMenuOpen ? "Close menu" : "Open menu"} />
      </NavbarContent>

      <NavbarContent className="sm:hidden pr-3" justify="center">
        <NavbarBrand>
          <LikeShapes size="44" color="#cc00cc" />
        </NavbarBrand>
      </NavbarContent>

      {/* Desktop Navbar */}
      <NavbarContent className="hidden sm:flex gap-4" justify="end">
        <NavbarBrand as={Link} to="/">
          <LikeShapes size="44" color="#cc00cc" />
        </NavbarBrand>
        {token && (
          <NavbarItem>
            <NavLink
              to="/posts"
              className={({ isActive }) =>
                `text-3xl ${isActive ? "text-fuchsia-600 font-bold" : "text-gray-500"}`
              }
            >
              Posts
            </NavLink>
          </NavbarItem>
        )}
      </NavbarContent>

      {/* Avatar / Dropdown */}
      <NavbarContent justify="end">
        {token ? (
          <NavbarItem>
            <Dropdown placement="bottom-end">
              <DropdownTrigger>
                <div className="relative">
                  <Avatar
                    isBordered
                    as="button"
                    className="transition-transform cursor-pointer"
                    color="secondary"
                    name={userData?.name || "User"}
                    size="md"
                    src={userData?.photo || "https://i.pravatar.cc/150?u=a042581f4e29026704d"}
                  />
                  <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    onChange={handleFileChange}
                  />
                </div>
              </DropdownTrigger>
              <DropdownMenu aria-label="Profile Actions" variant="flat">
                <DropdownItem key="profile" className="h-14 gap-2">
                  <p className="font-semibold">Signed in as</p>
                  <p className="font-semibold">{userData?.email || "user@example.com"}</p>
                </DropdownItem>
                <DropdownItem key="settings">Name: {userData?.name}</DropdownItem>
                <DropdownItem key="update_photo" onClick={() => fileInputRef.current.click()}>
                  Update Profile Photo
                </DropdownItem>
                <DropdownItem key="logout" color="danger" onClick={logout}>
                  Log Out
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </NavbarItem>
        ) : (
          <NavbarItem>
            <Button as={Link} color="secondary" to="register" variant="shadow">
              Sign Up
            </Button>
          </NavbarItem>
        )}
      </NavbarContent>

      {/* Mobile Menu */}
      <NavbarMenu>
        {token ? (
          <NavbarMenuItem>
            <Link onClick={() => setIsMenuOpen(false)} to="/posts">
              Posts
            </Link>
          </NavbarMenuItem>
        ) : (
          <NavbarMenuItem>
            <Link onClick={() => setIsMenuOpen(false)} to="register">
              Sign Up
            </Link>
          </NavbarMenuItem>
        )}
      </NavbarMenu>

      {isUploading && <Loading />}
    </Navbar>
  );
}
