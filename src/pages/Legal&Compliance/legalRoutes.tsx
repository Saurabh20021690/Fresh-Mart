// Add these routes inside your existing router configuration
// Example using React Router v6 with createBrowserRouter or nested routes

import LegalLayout from "./LegalLayout";
import TermsAndConditions from "./TermsAndConditions";
import PrivacyPolicy from "./PrivacyPolicy";
import RefundCancellation from "./RefundCancellation";
import ShippingDelivery from "./ShippingDelivery";
import ReturnPolicy from "./ReturnPolicy";
import CookiePolicy from "./CookiePolicy";
import Disclaimer from "./Disclaimer";
import IntellectualProperty from "./IntellectualProperty";
import AcceptableUsePolicy from "./AcceptableUsePolicy";
import DataProtectionGDPR from "./DataProtectionGDPR";
import { Navigate } from "react-router-dom";

export const legalRoutes = {
  path: "legal",
  element: <LegalLayout />,
  children: [
    // Default redirect to Terms & Conditions
    { index: true, element: <Navigate to="terms" replace /> },
    { path: "terms", element: <TermsAndConditions /> },
    { path: "privacy", element: <PrivacyPolicy /> },
    { path: "refund", element: <RefundCancellation /> },
    { path: "shipping", element: <ShippingDelivery /> },
    { path: "return", element: <ReturnPolicy /> },
    { path: "cookie", element: <CookiePolicy /> },
    { path: "disclaimer", element: <Disclaimer /> },
    { path: "intellectual-property", element: <IntellectualProperty /> },
    { path: "acceptable-use", element: <AcceptableUsePolicy /> },
    { path: "gdpr", element: <DataProtectionGDPR /> },
  ],
};

// ─── Usage ────────────────────────────────────────────────────────────────────
// In your main router file (e.g. App.tsx or router.tsx):
//
// import { createBrowserRouter } from "react-router-dom";
// import { legalRoutes } from "./legalRoutes";
//
// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <RootLayout />,
//     children: [
//       // ...your other routes
//       legalRoutes,
//     ],
//   },
// ]);