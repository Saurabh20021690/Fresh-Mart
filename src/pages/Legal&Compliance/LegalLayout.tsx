// import { NavLink, Outlet } from "react-router-dom";
// import { Scale, Phone, ChevronRight } from "lucide-react";
// import Header from "@/components/Header";
// import Footer from "@/components/SemicircleFooter";

// const navItems = [
//     { label: "Terms & Conditions", path: "terms" },
//     { label: "Privacy Policy", path: "privacy" },
//     { label: "Refund & Cancellation", path: "refund" },
//     { label: "Shipping & Delivery", path: "shipping" },
//     { label: "Return Policy", path: "return" },
//     { label: "Cookie Policy", path: "cookie" },
//     { label: "Disclaimer", path: "disclaimer" },
//     { label: "Intellectual Property", path: "intellectual-property" },
//     { label: "Acceptable Use Policy", path: "acceptable-use" },
//     { label: "Data Protection (GDPR)", path: "gdpr" },
// ];

// export default function LegalLayout() {
//     return (
//         <div className="min-h-screen bg-background flex flex-col">
//             <Header />

//             {/* Hero Header Section */}
//             <div>
//                 <div className="max-w-7xl mx-auto px-6 py-10 md:py-14">
//                     <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground">
//                         Legal & Compliance
//                     </h1>
//                     <p className="mt-2 text-muted-foreground text-base max-w-2xl">
//                         Review our policies, terms, and operational documentation.
//                     </p>
//                 </div>
//             </div>

//             {/* Main Container */}
//             <div className="max-w-7xl mx-auto w-full px-4 md:px-6 py-6 md:py-10 flex flex-col md:flex-row gap-8">

//                 {/* Mobile Navigation (Visible only on small screens) */}
//                 <div className="md:hidden sticky top-0 z-10 bg-background/80 backdrop-blur-md -mx-4 px-4 py-3 border-b border-border overflow-x-auto no-scrollbar">
//                     <div className="flex gap-2 w-max">
//                         {navItems.map((item) => (
//                             <NavLink
//                                 key={item.path}
//                                 to={item.path}
//                                 className={({ isActive }) =>
//                                     `whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold transition-all ${isActive
//                                         ? "bg-primary text-primary-foreground shadow-sm"
//                                         : "bg-secondary text-muted-foreground border border-transparent"
//                                     }`
//                                 }
//                             >
//                                 {item.label}
//                             </NavLink>
//                         ))}
//                     </div>
//                 </div>

//                 {/* Desktop Sidebar (Hidden on mobile) */}
//                 <aside className="hidden md:block w-64 shrink-0 space-y-1">
//                     <div className="sticky top-24 space-y-6">
//                         <nav className="space-y-1">
//                             {navItems.map((item) => (
//                                 <NavLink
//                                     key={item.path}
//                                     to={item.path}
//                                     className={({ isActive }) =>
//                                         `flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all group ${isActive
//                                             ? "bg-primary/10 text-primary"
//                                             : "text-muted-foreground hover:bg-secondary hover:text-foreground"
//                                         }`
//                                     }
//                                 >
//                                     {/* We use a function as children to access isActive for the icon */}
//                                     {({ isActive }) => (
//                                         <>
//                                             {item.label}
//                                             <ChevronRight
//                                                 className={`w-4 h-4 transition-transform ${isActive ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2 group-hover:opacity-50 group-hover:translate-x-0"
//                                                     }`}
//                                             />
//                                         </>
//                                     )}
//                                 </NavLink>
//                             ))}
//                         </nav>

//                         {/* Support Card */}
//                         <div className="rounded-2xl border border-border bg-gradient-to-br from-card to-secondary p-5 shadow-sm">
//                             <div className="flex items-center gap-2 mb-3">
//                                 <div className="p-1.5 bg-primary/10 rounded-lg">
//                                     <Scale className="w-4 h-4 text-primary" />
//                                 </div>
//                                 <span className="text-sm font-bold text-foreground">Need help?</span>
//                             </div>
//                             <p className="text-xs leading-relaxed text-muted-foreground mb-4">
//                                 Have questions regarding our B2B terms? Our legal team is here to assist.
//                             </p>
//                             <a href="tel:+1234567890" className="block">
//                                 <button className="w-full flex items-center justify-center gap-2 rounded-lg bg-foreground text-background px-3 py-2.5 text-xs font-bold hover:opacity-90 transition-opacity">
//                                     <Phone className="w-3.5 h-3.5" />
//                                     +1 (234) 567-890
//                                 </button>
//                             </a>
//                         </div>
//                     </div>
//                 </aside>

//                 {/* Content Area */}
//                 <main className="flex-1 min-w-0">
//                     <div className="bg-card rounded-2xl border border-border p-6 md:p-10 shadow-sm min-h-[60vh]">
//                         <article className="prose prose-sm md:prose-base prose-neutral dark:prose-invert max-w-none">
//                             <Outlet />
//                         </article>
//                     </div>
//                 </main>
//             </div>

//             <div className="mt-auto">
//                 <Footer />
//             </div>
//         </div>
//     );
// }

import { useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { Scale, Phone, ChevronRight, ChevronDown, ShieldCheck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/SemicircleFooter";

const navItems = [
    { label: "Terms & Conditions", path: "terms" },
    { label: "Privacy Policy", path: "privacy" },
    { label: "Refund & Cancellation", path: "refund" },
    { label: "Shipping & Delivery", path: "shipping" },
    { label: "Return Policy", path: "return" },
    { label: "Cookie Policy", path: "cookie" },
    { label: "Disclaimer", path: "disclaimer" },
    { label: "Intellectual Property", path: "intellectual-property" },
    { label: "Acceptable Use Policy", path: "acceptable-use" },
    { label: "Data Protection (GDPR)", path: "gdpr" },
];

export default function LegalLayout() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    // Get current label based on path for the mobile selector
    const currentPath = location.pathname.split("/").pop();
    const currentLabel = navItems.find(item => item.path === currentPath)?.label || "Legal Menu";

    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Header />

            {/* Hero Header Section */}
            <div className="bg-secondary/30 border-b border-border/50">
                <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-primary/10 rounded-lg">
                            <ShieldCheck className="w-5 h-5 text-primary" />
                        </div>
                        <span className="text-xs font-bold uppercase tracking-widest text-primary">Trust Center</span>
                    </div>
                    <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-foreground">
                        Legal & Compliance
                    </h1>
                    <p className="mt-4 text-muted-foreground text-base md:text-lg max-w-2xl leading-relaxed">
                        Transparent documentation regarding our policies, terms, and how we protect your data.
                    </p>
                </div>
            </div>

            {/* Main Container */}
            <div className="max-w-7xl mx-auto w-full px-0 md:px-6 py-0 md:py-10 flex flex-col md:flex-row gap-8">

                {/* Mobile Navigation Dropdown (Visible only on mobile) */}
                <div className="md:hidden sticky top-0 z-20 bg-background/95 backdrop-blur-md border-b border-border px-4 py-3">
                    <button 
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="w-full flex items-center justify-between px-4 py-3 bg-secondary rounded-xl text-sm font-semibold text-foreground border border-border"
                    >
                        <span className="flex items-center gap-2">
                            <Scale className="w-4 h-4 text-primary" />
                            {currentLabel}
                        </span>
                        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isMobileMenuOpen ? "rotate-180" : ""}`} />
                    </button>

                    {/* Expandable Mobile Menu */}
                    {isMobileMenuOpen && (
                        <div className="absolute left-0 right-0 top-[calc(100%+1px)] bg-background border-b border-border shadow-xl max-h-[60vh] overflow-y-auto p-4 animate-in fade-in slide-in-from-top-2">
                            <div className="grid grid-cols-1 gap-1">
                                {navItems.map((item) => (
                                    <NavLink
                                        key={item.path}
                                        to={item.path}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className={({ isActive }) =>
                                            `flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                                                isActive 
                                                ? "bg-primary text-primary-foreground" 
                                                : "text-muted-foreground hover:bg-secondary"
                                            }`
                                        }
                                    >
                                        {item.label}
                                        <ChevronRight className="w-4 h-4 opacity-50" />
                                    </NavLink>
                                ))}
                            </div>
                            <div className="mt-4 pt-4 border-t border-border">
                                <a href="tel:+1234567890" className="flex items-center gap-3 px-4 py-3 text-primary font-bold text-sm">
                                    <Phone className="w-4 h-4" />
                                    Support: +1 (234) 567-890
                                </a>
                            </div>
                        </div>
                    )}
                </div>

                {/* Desktop Sidebar (Hidden on mobile) */}
                <aside className="hidden md:block w-72 shrink-0">
                    <div className="sticky top-24 space-y-6">
                        <nav className="space-y-1 bg-secondary/20 p-2 rounded-2xl border border-border/50">
                            {navItems.map((item) => (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    className={({ isActive }) =>
                                        `flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all group ${isActive
                                            ? "bg-background text-primary shadow-sm border border-border"
                                            : "text-muted-foreground hover:bg-background/50 hover:text-foreground"
                                        }`
                                    }
                                >
                                    {({ isActive }) => (
                                        <>
                                            {item.label}
                                            <ChevronRight
                                                className={`w-4 h-4 transition-transform ${isActive ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2 group-hover:opacity-50 group-hover:translate-x-0"
                                                    }`}
                                            />
                                        </>
                                    )}
                                </NavLink>
                            ))}
                        </nav>

                        {/* Support Card */}
                        <div className="rounded-2xl border border-border bg-gradient-to-br from-card to-secondary p-6 shadow-sm">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="p-2 bg-primary/10 rounded-lg">
                                    <Scale className="w-5 h-5 text-primary" />
                                </div>
                                <span className="text-sm font-bold text-foreground">Need Assistance?</span>
                            </div>
                            <p className="text-xs leading-relaxed text-muted-foreground mb-5">
                                If you have specific questions regarding our compliance or data handling, reach out to our legal desk.
                            </p>
                            <a href="tel:+1234567890">
                                <button className="w-full flex items-center justify-center gap-2 rounded-xl bg-foreground text-background px-4 py-3 text-xs font-bold hover:bg-foreground/90 transition-colors">
                                    <Phone className="w-4 h-4" />
                                    Contact Legal Dept
                                </button>
                            </a>
                        </div>
                    </div>
                </aside>

                {/* Content Area */}
                <main className="flex-1 min-w-0">
                    <div className="bg-card md:rounded-3xl border-x-0 md:border border-border p-6 md:p-12 shadow-sm min-h-[70vh]">
                        <article className="prose prose-neutral dark:prose-invert max-w-none 
                            prose-headings:font-bold prose-h1:text-3xl prose-p:text-muted-foreground prose-p:leading-relaxed">
                            <Outlet />
                        </article>
                    </div>
                </main>
            </div>

            <div className="mt-12 md:mt-20">
                <Footer />
            </div>
        </div>
    );
}