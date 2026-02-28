import { createBrowserRouter } from "react-router-dom";
import Layout from "../Components/Layout/Layout";
import Posts from "../Pages/Posts/Posts";
import Login from "../Pages/Login/Login";
import Register from "../Pages/Register/Register"
import NotFound from "../Pages/NotFound/NotFound";
import { ProtectedRoute, PublicRoute } from "../Routes/RouteGuards/RouteGuards";
import Loading from "../Pages/Loading/Loading";
import PostDetails from "../Pages/PostDetails/PostDetails";

export const myRouter = createBrowserRouter([
  {
    path: "", element: <Layout/>, children:[
      {index: true ,element: (
          <ProtectedRoute>
            <Posts/>
          </ProtectedRoute>
        )
      },
      {
        path: "posts",
        element: (
          <ProtectedRoute>
            <Posts/>
          </ProtectedRoute>
        )
      },
      {
        path: "postDetails/:id",
        element: (
          <ProtectedRoute>
            <PostDetails/>
          </ProtectedRoute>
        )
      },
      {
        path: "loading",
        element: <Loading />
      },
      {
        path: "login",
        element: (
          <PublicRoute>
            <Login/>
          </PublicRoute>
        )
      },
      {
        path: "register",
        element: (
          <PublicRoute>
            <Register/>
          </PublicRoute>
        )
      },
      { path: "*", element: <NotFound/> }
    ]
  }
])