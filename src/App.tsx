import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import Login from "./pages/Login";
import ProductDetail from "./pages/ProductDetail";
import Profile from "./pages/Profile";
import Orders from "./pages/Orders";
import NotFound from "./pages/NotFound";
import About from "./pages/About";
import CartSidebar from "@/components/CartSidebar";
import ProtectedRoute from "@/components/ProtectedRoute";
import ProductsPage from "./pages/ProductPage";
import ScrollToTop from "./components/ScrollToTop";
import LegalLayout from "./pages/Legal&Compliance/LegalLayout";
import PrivacyPolicy from "./pages/Legal&Compliance/PrivacyPolicy";
import TermsAndConditions from "./pages/Legal&Compliance/TermsAndConditions";
import RefundCancellation from "./pages/Legal&Compliance/RefundCancellation";
import ShippingDelivery from "./pages/Legal&Compliance/ShippingDelivery";
import ReturnPolicy from "./pages/Legal&Compliance/ReturnPolicy";
import CookiePolicy from "./pages/Legal&Compliance/CookiePolicy";
import Disclaimer from "./pages/Legal&Compliance/Disclaimer";
import IntellectualProperty from "./pages/Legal&Compliance/IntellectualProperty";
import AcceptableUsePolicy from "./pages/Legal&Compliance/AcceptableUsePolicy";
import DataProtectionGDPR from "./pages/Legal&Compliance/DataProtectionGDPR";

import CareersPage from "./pages/Company/Careers";
import LiveMarketPage from "./pages/Business/LiveMarket";
import CaseStudiesPage from "./pages/Business/CaseStudies";
import PartnerFarms from "./pages/Business/PartnerFarms";
import Account from "./pages/Business/Account";
import QualityCertificationsPage from "./pages/Business/QualityCertifications";
import QualityAssurance from "./pages/Company/Quality";
import Sustainability from "./pages/Company/Sustainability";
import PressMedia from "./pages/Company/PressMedia";
import Mission from "./pages/Company/Mission";
import FarmersSourcingPage from "./pages/Company/FarmerSource";
import TestimonialsPage from "./pages/Business/Testimonials";
import Contact from "./pages/Contact";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
      <ScrollToTop />
        <CartSidebar /> {/* Global Cart Sidebar */}
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/product/:slug" element={<ProductDetail />} />
           {/* company */}
           <Route path="/mission" element={<Mission />} />
            <Route path="/farmersource" element={<FarmersSourcingPage/>} />
           <Route path="/quality" element={<QualityAssurance />} />
          <Route path="/sustainability" element={<Sustainability />} />
          <Route path="/press-media" element={<PressMedia />} /> 
            <Route path="/careers" element={<CareersPage />} />
              

                {/* For Business */}
         <Route path="/livemarket" element={<LiveMarketPage />} />
         <Route path="/casestudies" element={<CaseStudiesPage />} /> 
         <Route path="/partnerfarms" element={<PartnerFarms />} /> 
         <Route path="/account" element={<Account/>} /> 
         <Route path="/testimonials" element={<TestimonialsPage/>} /> 
         <Route path="/certifications" element={<QualityCertificationsPage/>} /> 

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/profile" element={<Profile />} />
            <Route path="/orders" element={<Orders />} />
          </Route>

          <Route path="/legal" element={<LegalLayout />}>
            <Route index element={<Navigate to="terms" replace />} />
            <Route path="terms" element={<TermsAndConditions />} />
            <Route path="privacy" element={<PrivacyPolicy />} />
            <Route path="refund" element={<RefundCancellation />} />
            <Route path="shipping" element={<ShippingDelivery />} />
            <Route path="return" element={<ReturnPolicy />} />
            <Route path="cookie" element={<CookiePolicy />} />
            <Route path="disclaimer" element={<Disclaimer />} />
            <Route path="intellectual-property" element={<IntellectualProperty />} />
            <Route path="acceptable-use" element={<AcceptableUsePolicy />} />
            <Route path="gdpr" element={<DataProtectionGDPR />} />
            
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
