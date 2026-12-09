import { Link, Route, Routes } from "react-router-dom";
import { useState } from "react";
import Logo from "../../components/logo";
import { RxDashboard } from "react-icons/rx";
import { IoBagOutline, IoSettingsOutline } from "react-icons/io5";
import { SlLayers } from "react-icons/sl";
import { BsCart2 } from "react-icons/bs";
import { LuHeartHandshake } from "react-icons/lu";
import { LiaWarehouseSolid } from "react-icons/lia";
import { PiTagLight } from "react-icons/pi";
import { CiStar } from "react-icons/ci";
import { FiUsers, FiSearch, FiBell, FiMenu, FiChevronDown, FiExternalLink } from "react-icons/fi";
import { VscGraph } from "react-icons/vsc";
import AdminProductPage from "./adminProducts/adminProductsPage";
import AdminCategoriesPage from "./adminCategories/adminCategoriesPage";
import AdminInventoryPage from "./adminInventory/adminInventory";
import AdminCollectionPage from "./adminCollections/adminCollections";
import AdminPromotionPage from "./adminPromotion/adminPromotion";

function DashboardHome() {
    return (
        <div className="p-6 font-sans">
            <h1 className="text-xl font-[var(--weight-semibold)] text-[var(--color-text)]">
                Dashboard Overview
            </h1>
        </div>
    );
}

export default function AdminDashboard(){
    const [searchQuery, setSearchQuery] = useState("");

    return(
        <div className = "w-full min-h-screen flex bg-[var(--color-surface)] font-sans text-[var(--color-text)] antialiased">
            <div className="relative overflow-hidden w-[260px] shrink-0 min-h-screen flex flex-col justify-between bg-[#182226] text-white border-r border-white/10">
                {/* Bottom shopping bag artwork with smooth charcoal fade */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[220px] bg-[url('/bgImg2.png')] bg-cover bg-bottom opacity-20 mix-blend-luminosity z-0"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[230px] bg-gradient-to-b from-[#182226] via-[#182226]/75 to-[#182226]/30 z-0"
                />

                <div className="relative z-10">
                    <div className="w-full h-[64px] flex items-center px-4 border-b border-white/10">
                        <Logo size="md" variant="dark" />
                    </div>
                    <div className="w-full px-3 py-3 space-y-4">
                        <div>
                            <p className="px-3 mb-1.5 text-[10px] font-[var(--weight-semibold)] tracking-[0.12em] uppercase text-white/50">
                                MAIN MENU
                            </p>
                            <div className="space-y-1 text-[13px] font-[var(--weight-medium)]">
                                <div className="flex items-center justify-center">
                                   <Link to = "/admin" className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-[var(--radius-lg)] bg-[var(--color-primary)] text-[var(--color-text-inverse)] font-[var(--weight-semibold)] transition-colors">
                                    <RxDashboard className="text-[16px] shrink-0" />
                                        Dashboard
                                   </Link>
                                </div>
                                <div className="flex items-center justify-center">
                                   <Link to = "/admin/products" className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-[var(--radius-lg)] text-white/75 hover:text-white hover:bg-white/10 transition-colors">
                                    <IoBagOutline className="text-[16px] shrink-0" />
                                        Products
                                   </Link>
                                </div>
                                <div className="flex items-center justify-center">
                                   <Link to = "/admin/categories" className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-[var(--radius-lg)] text-white/75 hover:text-white hover:bg-white/10 transition-colors">
                                    <SlLayers className="text-[16px] shrink-0" />
                                        Categories
                                   </Link>
                                </div>
                                <div className="flex items-center justify-center">
                                   <Link to = "/admin/collections" className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-[var(--radius-lg)] text-white/75 hover:text-white hover:bg-white/10 transition-colors">
                                    <LuHeartHandshake className="text-[16px] shrink-0" />
                                        Collections
                                   </Link>
                                </div>
                                <div className="flex items-center justify-center">
                                   <Link to = "/admin/orders" className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-[var(--radius-lg)] text-white/75 hover:text-white hover:bg-white/10 transition-colors">
                                    <BsCart2 className="text-[16px] shrink-0" />
                                        Orders
                                   </Link>
                                </div>
                                <div className="flex items-center justify-center">
                                   <Link to = "/admin/inventory" className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-[var(--radius-lg)] text-white/75 hover:text-white hover:bg-white/10 transition-colors">
                                    <LiaWarehouseSolid className="text-[16px] shrink-0"/>
                                        Inventory
                                   </Link>
                                </div>
                                <div className="flex items-center justify-center">
                                   <Link to = "/admin/promotions" className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-[var(--radius-lg)] text-white/75 hover:text-white hover:bg-white/10 transition-colors">
                                    <PiTagLight className="text-[16px] shrink-0"/>
                                        Promotions
                                   </Link>
                                </div>
                                <div className="flex items-center justify-center">
                                   <Link to = "/admin/reviews" className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-[var(--radius-lg)] text-white/75 hover:text-white hover:bg-white/10 transition-colors">
                                    <CiStar className="text-[16px] shrink-0" />
                                        Reviews & Feedbacks
                                   </Link>
                                </div>
                            </div>
                        </div>

                        <div className="pt-2 border-t border-white/10">
                            <p className="px-3 mb-1.5 text-[10px] font-[var(--weight-semibold)] tracking-[0.12em] uppercase text-white/50">
                                ADMINISTRATION
                            </p>
                            <div className="space-y-1 text-[13px] font-[var(--weight-medium)]">
                                <div className="flex items-center justify-center">
                                   <Link to = "/admin/users" className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-[var(--radius-lg)] text-white/75 hover:text-white hover:bg-white/10 transition-colors">
                                    <FiUsers className="text-[16px] shrink-0"/>
                                        Users
                                   </Link>
                                </div>
                                <div className="flex items-center justify-center">
                                   <Link to = "/admin/reports" className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-[var(--radius-lg)] text-white/75 hover:text-white hover:bg-white/10 transition-colors">
                                     <VscGraph className="text-[16px] shrink-0" />
                                        Reports
                                   </Link>
                                </div>
                                <div className="flex items-center justify-center">
                                   <Link to = "/admin/settings" className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-[var(--radius-lg)] text-white/75 hover:text-white hover:bg-white/10 transition-colors">
                                    <IoSettingsOutline className="text-[16px] shrink-0" />
                                        Settings
                                   </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="relative z-10 p-3">
                    <Link
                        to="/"
                        className="w-full flex items-center justify-between px-3.5 py-2.5 text-[13px] font-[var(--weight-medium)] rounded-[var(--radius-lg)] border border-[var(--color-primary)]/60 bg-white/5 text-white hover:bg-[var(--color-primary)] hover:text-[var(--color-text-inverse)] transition-colors"
                    >
                        <span>View Storefront</span>
                        <FiExternalLink className="text-[14px]" />
                    </Link>
                </div>
            </div>

            <div className="w-[calc(100%-260px)] min-h-screen bg-[#f2f6fc]" >
                <div className="w-full h-[64px] px-5 flex items-center justify-between bg-[var(--color-surface)] border-b border-[var(--color-border)]">
                    <div className="flex items-center gap-3 flex-1 max-w-md">
                        <button
                            type="button"
                            aria-label="Toggle sidebar"
                            className="p-2 rounded-[var(--radius-lg)] text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-primary)]/10 transition-colors cursor-pointer"
                        >
                            <FiMenu className="text-[20px]" />
                        </button>
                        <div className="w-full flex items-center gap-4 px-4.5 py-2.5 rounded-[var(--radius-lg)] bg-[#f2f6fc] border border-[var(--color-border)]">
                            <FiSearch className="text-[15px] text-[var(--color-text-muted)] shrink-0" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search pages..."
                                className="w-full bg-transparent outline-none text-[14px] font-[var(--weight-medium)] text-[var(--color-text)] placeholder:font-normal placeholder:text-[var(--color-text-muted)]"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <button
                            type="button"
                            aria-label="Notifications"
                            className="relative p-2 rounded-[var(--radius-lg)] text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-primary)]/10 transition-colors cursor-pointer"
                        >
                            <FiBell className="text-[20px]" />
                            <span className="w-2 h-2 rounded-full bg-[var(--color-primary)] absolute top-1.5 right-1.5" />
                        </button>

                        <div className="flex items-center gap-2.5 pl-3 border-l border-[var(--color-border)]">
                            <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-[var(--color-text-inverse)] flex items-center justify-center text-[12px] font-[var(--weight-semibold)] shrink-0">
                                SA
                            </div>
                            <div className="hidden sm:flex flex-col leading-tight">
                                <span className="text-[14px] font-[var(--weight-semibold)] text-[var(--color-text)]">
                                    System Admin
                                </span>
                                <span className="text-[13px] font-[var(--weight-medium)] text-[var(--color-text-muted)]">
                                    Administrator
                                </span>
                            </div>
                            <FiChevronDown className="text-[14px] text-[var(--color-text-muted)]" />
                        </div>
                    </div>
                </div>

                <div className="h-[calc(100vh-64px)] w-full max-w-full overflow-y-auto">
                    <Routes>
                        <Route index element={<DashboardHome />} />
                        <Route path="products" element={<AdminProductPage />} />
                        <Route path="categories" element={<AdminCategoriesPage/>} />
                        <Route path="inventory" element={<AdminInventoryPage/>}/>
                        <Route path="collections" element={<AdminCollectionPage/>}/>
                        <Route path="promotions" element={<AdminPromotionPage/>}/>
                    </Routes>
                </div>
            </div>
        </div>
    )
}