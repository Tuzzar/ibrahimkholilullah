import { lazy, Suspense, useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import About from "./pages/About.tsx";
import Projects from "./pages/Projects.tsx";
import Blog from "./pages/Blog.tsx";
import BlogPost from "./pages/BlogPost.tsx";
import Services from "./pages/Services.tsx";
import CaseStudy from "./pages/CaseStudy.tsx";
// Admin and sign-in are loaded on demand so visitors never download them.
const Auth = lazy(() => import("./pages/Auth.tsx"));
const AdminLayout = lazy(() => import("./components/admin/AdminLayout.tsx"));
const Dashboard = lazy(() => import("./pages/admin/Dashboard.tsx"));
const AdminProjects = lazy(() => import("./pages/admin/AdminProjects.tsx"));
const AdminMessages = lazy(() => import("./pages/admin/AdminMessages.tsx"));
const AdminContact = lazy(() => import("./pages/admin/AdminContact.tsx"));
const AdminContent = lazy(() => import("./pages/admin/AdminContent.tsx"));
const AdminUsers = lazy(() => import("./pages/admin/AdminUsers.tsx"));
const AdminBlog = lazy(() => import("./pages/admin/AdminBlog.tsx"));
const AdminAnalytics = lazy(() => import("./pages/admin/AdminAnalytics.tsx"));
const AdminServices = lazy(() => import("./pages/admin/AdminServices.tsx"));
const AdminCaseStudies = lazy(() => import("./pages/admin/AdminCaseStudies.tsx"));
import { AuthProvider } from "./contexts/AuthContext";
import { HireModalProvider } from "./components/HireModal";
import CustomCursor from "./components/CustomCursor";
import LoadingScreen from "./components/LoadingScreen";
import LiveTimePill from "./components/LiveTimePill";
import SmoothScroll from "./components/SmoothScroll";
import PageTransition from "./components/PageTransition";
import Spotlight from "./components/fx/Spotlight";
import CommandPalette from "./components/fx/CommandPalette";
import Analytics from "./components/Analytics";
import WhatsAppFab from "./components/WhatsAppFab";

const queryClient = new QueryClient();

const RouteFallback = () => (
  <div className="min-h-screen bg-background flex items-center justify-center">
    <img src="/logo-white.png" alt="" className="w-10 h-10 object-contain animate-pulse" />
  </div>
);

const App = () => {
  // React has rendered: reveal the page (see the pre-boot script in index.html).
  useEffect(() => document.documentElement.classList.remove("pre-boot"), []);
  return (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <LoadingScreen />
      <CustomCursor />
      <BrowserRouter>
        <AuthProvider>
          <HireModalProvider>
            <SmoothScroll />
            <ScrollToTop />
            <PageTransition />
            <Spotlight />
            <CommandPalette />
            <Analytics />
            <LiveTimePill />
            <WhatsAppFab />
            <Suspense fallback={<RouteFallback />}>
            <Routes>
            {["", "/bn"].flatMap((prefix) => [
              <Route key={`${prefix}/`} path={prefix || "/"} element={<Index />} />,
              <Route key={`${prefix}/about`} path={`${prefix}/about`} element={<About />} />,
              <Route key={`${prefix}/projects`} path={`${prefix}/projects`} element={<Projects />} />,
              <Route key={`${prefix}/case`} path={`${prefix}/projects/:slug`} element={<CaseStudy />} />,
              <Route key={`${prefix}/services`} path={`${prefix}/services`} element={<Services />} />,
              <Route key={`${prefix}/blog`} path={`${prefix}/blog`} element={<Blog />} />,
              <Route key={`${prefix}/post`} path={`${prefix}/blog/:slug`} element={<BlogPost />} />,
            ])}
            <Route path="/auth" element={<Auth />} />
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="analytics" element={<AdminAnalytics />} />
              <Route path="services" element={<AdminServices />} />
              <Route path="case-studies" element={<AdminCaseStudies />} />
              <Route path="projects" element={<AdminProjects />} />
              <Route path="messages" element={<AdminMessages />} />
              <Route path="contact" element={<AdminContact />} />
              <Route path="content" element={<AdminContent />} />
              <Route path="blog" element={<AdminBlog />} />
              <Route path="users" element={<AdminUsers />} />
            </Route>
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
            </Suspense>
          </HireModalProvider>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
  );
};

export default App;
