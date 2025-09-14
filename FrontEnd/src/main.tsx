import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import App from "./App";
import LoginPage from "./login";
import SignupPage from "./Signup";
import Dashboard from "./AdminDashboard";
import AdminPanel from "./AdminDashboard";
import UserProfile from "./components/userprofile";
import ForgotPasswordPage from "./usercomponent/forgetpassword";
import ResetPasswordPage from "./usercomponent/Reset Password";
import Users from "./usercomponent/Users";
import FeedbackPage from "./usercomponent/feedback";
import Careers from "./usercomponent/Career";
import Resources from "./usercomponent/resources";
import SuccessStories from "./usercomponent/SuccessStories";
import Multimedia from "./usercomponent/Multimedia";
import InternshipList from "./companyComponent/internship";
import Company from "./companyComponent/companyDashboard";
import CompanyApply from "./companyComponent/companyaply";
import Companyinternship from "./companyComponent/companyDashboard";



import "./index.css";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password/:token" element={<ResetPasswordPage />} />
      <Route path="/app" element={<App />} />
      <Route path="/AdminPanel" element={<AdminPanel />} />
      <Route path="/userPanel" element={<UserProfile />} />
      <Route path="/users" element={<Users />} />
      <Route path="/feedback" element={<FeedbackPage />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/resources" element={<Resources />} />
      <Route path="/success" element={<SuccessStories />} />
      <Route path="/multi" element={<Multimedia />} />

      {/* ✅ Internship Routes */}
      <Route path="/internship" element={<InternshipList />} />
      <Route path="/companyaply" element={<CompanyApply />} /> {/* fixed */}
      <Route path="/companyinternship" element={<Companyinternship />} /> {/* fixed */}



      {/* ✅ Company Dashboard */}
      <Route path="/company" element={<Company role="user" />} />
    </Routes>
  </BrowserRouter>
);    
