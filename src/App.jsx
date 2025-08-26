import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import Login from "./Login.jsx"
import Home from "./Home.jsx"
import NotFound from "./NotFound.jsx"
import AdminDashboard from "./Admin/AdminDashboard.jsx"
import CreateBlog from "./Admin/CreateBlog.jsx"
import PublicRoute from "./PublicRoute.jsx"
import PrivateRoutes from "./PrivateRoutes.jsx"
import { getCookie } from "./Utils.jsx"
import BlogDetail from "./BlogDetail.jsx"

function App() {

  var authenthicated = false; // This should be replaced with actual authentication logic
  const auth_token = getCookie('auth_token');
  if (auth_token) {
    authenthicated = true; // If the auth token exists, set isAuthenticated to true
  }

  return (
    <BrowserRouter>
      
      <Routes>
        <Route path="/admin/login" element={
          <PublicRoute isAuthenticated={authenthicated}>
            <Login />
          </PublicRoute>
          } />
        <Route path="/admin/dashboard" element={
          <PrivateRoutes isAuthenticated={authenthicated}>
            <AdminDashboard />
          </PrivateRoutes>
        } />
        <Route path="/admin/create-blog" element={
          <PrivateRoutes isAuthenticated={authenthicated}>
            <CreateBlog />
          </PrivateRoutes>
        } />
 
        
        <Route path="*" element={<NotFound />} />
        <Route path="/" element={<Home />} />
        <Route path="/blogs/:slug" element={<BlogDetail />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
