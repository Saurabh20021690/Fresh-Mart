

// import { Leaf, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from "lucide-react";

// const Footer = () => {
//   return (
//     <footer className="bg-[#0B1A2B] text-white pt-14 pb-6 px-4">
//       <div className="container mx-auto">
        
//         {/* TOP SECTION */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">

//           {/* BRAND */}
//           <div>
//             <div className="flex items-center gap-2 mb-4">
//               <div className="bg-green-500 p-2 rounded-lg">
//                 <Leaf className="w-5 h-5 text-white" />
//               </div>
//               <h2 className="text-xl font-bold">FreshBulk</h2>
//             </div>

//             <p className="text-sm text-gray-300 leading-relaxed mb-4">
//               The trusted B2B wholesale platform for commercial kitchens,
//               hotels, and retailers to source premium fresh produce in bulk
//               at daily market rates.
//             </p>

//             {/* SOCIALS */}
//             <div className="flex gap-3">
//               <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer">
//                 <Facebook size={16} />
//               </div>
//               <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer">
//                 <Twitter size={16} />
//               </div>
//               <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer">
//                 <Instagram size={16} />
//               </div>
//             </div>
//           </div>

//           {/* SHOP CATEGORIES */}
//           <div>
//             <h4 className="text-sm font-semibold mb-4 tracking-wide text-gray-200">
//               SHOP CATEGORIES
//             </h4>
//             <ul className="space-y-2 text-sm text-gray-400">
//               <li className="hover:text-white cursor-pointer">Onion, Potato & Garlic</li>
//               <li className="hover:text-white cursor-pointer">Tomatoes & Chilies</li>
//               <li className="hover:text-white cursor-pointer">Leafy Greens</li>
//               <li className="hover:text-white cursor-pointer">Exotic Veggies</li>
//               <li className="hover:text-white cursor-pointer">Fresh Fruits</li>
//             </ul>
//           </div>

//           {/* BUSINESS */}
//           <div>
//             <h4 className="text-sm font-semibold mb-4 tracking-wide text-gray-200">
//               FOR BUSINESS
//             </h4>
//             <ul className="space-y-2 text-sm text-gray-400">
//               <li className="hover:text-white cursor-pointer">Live Market Prices</li>
//               <li className="hover:text-white cursor-pointer">Delivery Guidelines</li>
//               <li className="hover:text-white cursor-pointer">Quality Standards</li>
//               <li className="hover:text-white cursor-pointer">Partner Farms</li>
//               <li className="hover:text-white cursor-pointer">Open Corporate Account</li>
//             </ul>
//           </div>

//           {/* CONTACT */}
//           <div>
//             <h4 className="text-sm font-semibold mb-4 tracking-wide text-gray-200">
//               CONTACT SUPPORT
//             </h4>

//             <ul className="space-y-3 text-sm text-gray-400">
//               <li className="flex items-center gap-2">
//                 <Phone size={14} /> 1800-123-4567
//               </li>
//               <li className="flex items-center gap-2">
//                 <Mail size={14} /> support@freshbulk.com
//               </li>
//               <li className="flex items-start gap-2">
//                 <MapPin size={14} className="mt-1" />
//                 FreshBulk Hub,<br />
//                 Wholesale Market Area,<br />
//                 Sector 4, New City.
//               </li>
//             </ul>
//           </div>
//         </div>

//         {/* DIVIDER */}
//         <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 gap-4">

//           {/* LEFT */}
//           <p>
//             © 2025 FreshBulk Supply. All rights reserved for B2B Wholesale.
//           </p>

//           {/* RIGHT */}
//           <div className="flex gap-6">
//             <span className="hover:text-white cursor-pointer">Privacy Policy</span>
//             <span className="hover:text-white cursor-pointer">Terms of Service</span>
//             <span className="hover:text-white cursor-pointer">Refund Policy</span>
//           </div>

//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;

//import { Leaf, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from "lucide-react";
//import { useNavigate } from "react-router-dom";

//const Footer = () => {
//  const navigate = useNavigate();

//  return (
//    <footer className="bg-[#0B1A2B] text-white pt-14 pb-6 px-4">
//      <div className="container mx-auto">
        
//        {/* TOP SECTION: 5-Column Grid */}
//        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-10">

//          {/* 1. BRAND & SOCIALS */}
//          <div className="lg:col-span-1">
//            <div className="flex items-center gap-2 mb-4">
//              <div className="bg-green-500 p-2 rounded-lg">
//                <Leaf className="w-5 h-5 text-white" />
//              </div>
//              <h2 className="text-xl font-bold"> Janaai Fresh Mart</h2>
//            </div>

//            <p className="text-sm text-gray-300 leading-relaxed mb-6">
//              The trusted B2B wholesale platform for commercial kitchens,
//              hotels, and retailers to source premium fresh produce.
//            </p>

//            <div className="flex gap-3">
//              <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer transition-colors">
//                <Facebook size={16} />
//              </div>
//              <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer transition-colors">
//                <Twitter size={16} />
//              </div>
//              <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer transition-colors">
//                <Instagram size={16} />
//              </div>
//            </div>
//          </div>

//          {/* 2. COMPANY & TRUST */}
//          <div>
//            <h4 className="text-sm font-semibold mb-4 tracking-wide text-gray-200 uppercase">
//              Company
//            </h4>
//            <ul className="space-y-2 text-sm text-gray-400">
//              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => navigate("/about")}>About Us</li>
//              <li className="hover:text-white cursor-pointer transition-colors">Our Mission & Vision</li>
//              <li className="hover:text-white cursor-pointer transition-colors">Our Farmers & Sourcing</li>
//              <li className="hover:text-white cursor-pointer transition-colors">Quality Assurance</li>
//              <li className="hover:text-white cursor-pointer transition-colors">Sustainability</li>
//              <li className="hover:text-white cursor-pointer transition-colors">Press & Media</li>
//              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => navigate("/careers")}>Careers</li>
//            </ul>
//          </div>

//          {/* 3. FOR BUSINESS (B2B Focused) */}
//          <div>
//            <h4 className="text-sm font-semibold mb-4 tracking-wide text-gray-200 uppercase">
//              For Business
//            </h4>
//            <ul className="space-y-2 text-sm text-gray-400">
//              <li className="hover:text-white cursor-pointer transition-colors">Live Market Prices</li>
//              <li className="hover:text-white cursor-pointer transition-colors">Case Studies</li>
//              <li className="hover:text-white cursor-pointer transition-colors">Testimonials</li>
//              <li className="hover:text-white cursor-pointer transition-colors">Partner Farms</li>
//              <li className="hover:text-white cursor-pointer transition-colors">Open Corporate Account</li>
//              <li className="hover:text-white cursor-pointer transition-colors font-medium text-green-500">Quality Certifications</li>
//            </ul>
//          </div>

//          {/* 4. CORE POLICIES */}
//          <div>
//            <h4 className="text-sm font-semibold mb-4 tracking-wide text-gray-200 uppercase">
//              Policies
//            </h4>
//            <ul className="space-y-2 text-sm text-gray-400">
//              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => navigate("/legal/shipping")}>Shipping & Delivery</li>
//              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => navigate("/legal/refund")}>Refund & Cancellation</li>
//              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => navigate("/legal/return")}>Return Policy</li>
//              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => navigate("/legal/acceptable-use")}>Acceptable Use</li>
//              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => navigate("/legal/intellectual-property")}>Intellectual Property</li>
//              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => navigate("/legal/gdpr")}>Data Protection (GDPR)</li>
//            </ul>
//          </div>

//          {/* 5. CONTACT & SUPPORT */}
//          <div>
//            <h4 className="text-sm font-semibold mb-4 tracking-wide text-gray-200 uppercase">
//              Contact Support
//            </h4>
//            <ul className="space-y-3 text-sm text-gray-400">
//              <li className="flex items-center gap-2">
//                <Phone size={14} className="text-green-500" /> 1800-123-4567
//              </li>
//              <li className="flex items-center gap-2">
//                <Mail size={14} className="text-green-500" /> support@ Janaai Fresh Mart.com
//              </li>
//              <li className="flex items-start gap-2 leading-relaxed">
//                <MapPin size={14} className="mt-1 text-green-500 flex-shrink-0" />
//                <span>
//                   Janaai Fresh Mart Hub,<br />
//                  Wholesale Market Area,<br />
//                  Sector 4, New City.
//                </span>
//              </li>
//            </ul>
//          </div>
//        </div>

//        {/* BOTTOM SECTION: DIVIDER & LEGAL STRIP */}
//        <div className="border-t border-white/10 pt-8 mt-4">
//          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            
//            {/* COPYRIGHT & COMPLIANCE */}
//            <div className="text-center lg:text-left">
//              <p className="text-sm text-gray-400">
//                © 2026 <span className="text-white font-medium"> Janaai Fresh Mart Supply Chain Solutions</span>. 
//                All rights reserved. 
//              </p>
//              <p className="text-[11px] text-gray-500 mt-1 uppercase tracking-tighter">
//                FSSAI License: 12345678901234 | GSTIN: 22AAAAA0000A1Z5
//              </p>
//            </div>

//            {/* MINOR LEGAL LINKS */}
//            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[12px] text-gray-500">
//              <span className="hover:text-white cursor-pointer transition-colors" onClick={() => navigate("/legal/privacy")}>Privacy Policy</span>
//              <span className="hover:text-white cursor-pointer transition-colors" onClick={() => navigate("/legal/terms")}>Terms & Conditions</span>
//              <span className="hover:text-white cursor-pointer transition-colors" onClick={() => navigate("/legal/cookie")}>Cookie Policy</span>
//              <span className="hover:text-white cursor-pointer transition-colors" onClick={() => navigate("/legal/disclaimer")}>Disclaimer</span>
//            </div>

//          </div>
//        </div>
//      </div>
//    </footer>
//  );
//};

//export default Footer;

import { Leaf, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="bg-[#0B1A2B] text-white pt-14 pb-6 px-4">
      <div className="container mx-auto">
        
        {/* TOP SECTION */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-10">

          {/* BRAND */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-green-500 p-2 rounded-lg">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-xl font-bold"> Janaai Fresh Mart</h2>
            </div>

            <p className="text-sm text-gray-300 mb-6">
              The trusted B2B wholesale platform for commercial kitchens,
              hotels, and retailers to source premium fresh produce.
            </p>

            <div className="flex gap-3">
              <div className="w-9 h-9 bg-white/10 flex items-center justify-center rounded-full hover:bg-white/20 cursor-pointer">
                <Facebook size={16} />
              </div>
              <div className="w-9 h-9 bg-white/10 flex items-center justify-center rounded-full hover:bg-white/20 cursor-pointer">
                <Twitter size={16} />
              </div>
              <div className="w-9 h-9 bg-white/10 flex items-center justify-center rounded-full hover:bg-white/20 cursor-pointer">
                <Instagram size={16} />
              </div>
            </div>
          </div>

          {/* COMPANY */}
          <div>
            <h4 className="text-sm font-semibold mb-4 uppercase">Company</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li onClick={() => navigate("/about")} className="hover:text-white cursor-pointer">About Us</li>
              <li onClick={() => navigate("/contact")} className="hover:text-white cursor-pointer">Contact </li>

              {/* SCROLL TO SECTIONS */}
              <li onClick={() => navigate("/mission")} className="hover:text-white cursor-pointer">Our Mission & Vision</li>
              <li onClick={() => navigate("/farmersource")} className="hover:text-white cursor-pointer">Our Farmers & Sourcing</li>
              <li onClick={() => navigate("/quality")} className="hover:text-white cursor-pointer">Quality Assurance</li>
              <li onClick={() => navigate("/sustainability")} className="hover:text-white cursor-pointer">Sustainability</li>
              <li onClick={() => navigate("/press-media")} className="hover:text-white cursor-pointer">Press & Media</li>

              <li onClick={() => navigate("/careers")} className="hover:text-white cursor-pointer">Careers</li>
            </ul>
          </div>

          {/* FOR BUSINESS */}
          <div>
            <h4 className="text-sm font-semibold mb-4 uppercase">For Business</h4>
            <ul className="space-y-2 text-sm text-gray-400">

              <li onClick={() => navigate("/livemarket")} className="hover:text-white cursor-pointer">
                Live Market Prices
              </li>

              <li onClick={() => navigate("/casestudies")} className="hover:text-white cursor-pointer">
                Case Studies
              </li>

              <li onClick={() => navigate("/testimonials")} className="hover:text-white cursor-pointer">
                Testimonials
              </li>

              <li onClick={() => navigate("/partnerfarms")} className="hover:text-white cursor-pointer">
                Partner Farms
              </li>

              <li onClick={() => navigate("/account")} className="hover:text-white cursor-pointer">
                Open Corporate Account
              </li>

              <li onClick={() => navigate("/certifications")} className="hover:text-green-500 cursor-pointer font-medium">
                Quality Certifications
              </li>

            </ul>
          </div>

          {/* POLICIES */}
          <div>
            <h4 className="text-sm font-semibold mb-4 uppercase">Policies</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li onClick={() => navigate("/legal/shipping")} className="hover:text-white cursor-pointer">Shipping & Delivery</li>
              <li onClick={() => navigate("/legal/refund")} className="hover:text-white cursor-pointer">Refund & Cancellation</li>
              <li onClick={() => navigate("/legal/return")} className="hover:text-white cursor-pointer">Return Policy</li>
              <li onClick={() => navigate("/legal/acceptable-use")} className="hover:text-white cursor-pointer">Acceptable Use</li>
              <li onClick={() => navigate("/legal/intellectual-property")} className="hover:text-white cursor-pointer">Intellectual Property</li>
              <li onClick={() => navigate("/legal/gdpr")} className="hover:text-white cursor-pointer">Data Protection (GDPR)</li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="text-sm font-semibold mb-4 uppercase">Contact Support</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-center gap-2">
                <Phone size={14} className="text-green-500" /> 1800-123-4567
              </li>
              <li className="flex items-center gap-2">
                <Mail size={14} className="text-green-500" /> support@janaaifreshmart.com
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={14} className="text-green-500 mt-1" />
                <span>
                  Janaai Fresh Mart Hub,<br />
                  Wholesale Market Area,<br />
                  Sector 4, New City.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            
            <div>
              <p className="text-sm text-gray-400">
                © 2026 <span className="text-white">Janaai Fresh Mart</span>. All rights reserved.
              </p>
            </div>

            <div className="flex gap-6 text-xs text-gray-500">
              <span onClick={() => navigate("/legal/privacy")} className="cursor-pointer hover:text-white">Privacy</span>
              <span onClick={() => navigate("/legal/terms")} className="cursor-pointer hover:text-white">Terms</span>
              <span onClick={() => navigate("/legal/cookie")} className="cursor-pointer hover:text-white">Cookies</span>
              <span onClick={() => navigate("/legal/disclaimer")} className="cursor-pointer hover:text-white">Disclaimer</span>
            </div>

          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;