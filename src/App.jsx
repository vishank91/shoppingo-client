import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import ShopPage from './pages/ShopPage'
import FeaturePage from './pages/FeaturePage'
import AboutPage from './pages/AboutPage'
import ContactUs from './pages/ContactUs'
import DashboardPage from './pages/DashboardPage'
import OrdersPage from './pages/OrdersPage'
import ProfilePage from './pages/ProfilePage'
import UpdateProfile from './pages/UpdateProfile'
import BuyerAddress from './pages/BuyerAddress'
import WishlistPage from './pages/WishlistPage'
import SignupPage from './pages/SignupPage'
import LoginPage from './pages/LoginPage'
import ForgetPassword1 from './pages/ForgetPassword1'
import CartPage from './pages/CartPage'
import ProductPage from './pages/ProductPage'
import OrderConfirmationPage from './pages/OrderConfirmationPage'
import ErrorPage from './pages/ErrorPage'
import TestimonialPage from './pages/TestimonialPage'
import AdminHomePage from './pages/Admin/AdminHomePage'
import AdminMaincategoryPage from './pages/Admin/Maincategory/AdminMaincategoryPage'
import AdminMaincategoryCreatePage from './pages/Admin/Maincategory/AdminMaincategoryCreatePage'
import AdminMaincategoryUpdatePage from './pages/Admin/Maincategory/AdminMaincategoryUpdatePage'
import AdminSubcategoryCreatePage from './pages/Admin/Subcategory/AdminSubcategoryCreatePage'
import AdminSubcategoryPage from './pages/Admin/Subcategory/AdminSubcategoryPage'
import AdminSubcategoryUpdatePage from './pages/Admin/Subcategory/AdminSubcategoryUpdatePage'
import AdminBrandPage from './pages/Admin/Brand/AdminBrandPage'
import AdminBrandCreatePage from './pages/Admin/Brand/AdminBrandCreatePage'
import AdminBrandUpdatePage from './pages/Admin/Brand/AdminBrandUpdatePage'
import AdminFeaturePage from './pages/Admin/Feature/AdminFeaturePage'
import AdminFeatureCreatePage from './pages/Admin/Feature/AdminFeatureCreatePage'
import AdminFeatureUpdatePage from './pages/Admin/Feature/AdminFeatureUpdatePage'
import AdminFaqPage from './pages/Admin/Faq/AdminFaqPage'
import AdminFaqCreatePage from './pages/Admin/Faq/AdminFaqCreatePage'
import AdminFaqUpdatePage from './pages/Admin/Faq/AdminFaqUpdatePage'
import AdminProductPage from './pages/Admin/Product/AdminProductPage'
import AdminProductCreatePage from './pages/Admin/Product/AdminProductCreatePage'
import AdminProductUpdatePage from './pages/Admin/Product/AdminProductUpdatePage'
import AdminSettingPage from './pages/Admin/Setting/AdminSettingPage'
import CheckoutPage from './pages/CheckoutPage'
import AdminNewsletterPage from './pages/Admin/Newsletter/AdminNewsletterPage'
import AdminContactUsPage from './pages/Admin/ContactUs/AdminContactUsPage'
import AdminContactUsShowPage from './pages/Admin/ContactUs/AdminContactUsShowPage'
import AdminCheckoutPage from './pages/Admin/Checkout/AdminCheckoutPage'
import AdminCheckoutShowPage from './pages/Admin/Checkout/AdminCheckoutShowPage'
import AdminUserCreatePage from './pages/Admin/User/AdminUserCreatePage'
import AdminUserPage from './pages/Admin/User/AdminUserPage'
import AdminUserUpdatePage from './pages/Admin/User/AdminUserUpdatePage'
import ForgetPassword2 from './pages/ForgetPassword2'
import ForgetPassword3 from './pages/ForgetPassword3'
import Payment from './pages/Payment'

export default function App() {
    return (
        <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path='' element={<HomePage />} />
                <Route path='/shop' element={< ShopPage />} />
                <Route path='/about' element={< AboutPage />} />
                <Route path='/feature' element={< FeaturePage />} />
                <Route path='/testimonial' element={< TestimonialPage />} />
                <Route path='/product/:_id' element={<ProductPage />} />
                <Route path='/contactus' element={< ContactUs />} />
                <Route path='/signup' element={< SignupPage />} />
                <Route path='/login' element={< LoginPage />} />
                <Route path='/forget-password1' element={< ForgetPassword1 />} />
                <Route path='/forget-password2' element={< ForgetPassword2 />} />
                <Route path='/forget-password3' element={< ForgetPassword3 />} />

                {/* Buyer Routes */}
                {
                    localStorage.getItem("login") ?
                        <>
                            <Route path='/dashboard' element={< DashboardPage />} />
                            <Route path='/orders' element={< OrdersPage />} />
                            <Route path='/profile' element={< ProfilePage />} />
                            <Route path='/update-profile' element={< UpdateProfile />} />
                            <Route path='/buyer-address' element={< BuyerAddress />} />
                            <Route path='/wishlist' element={< WishlistPage />} />
                            <Route path='/cart' element={< CartPage />} />
                            <Route path='/checkout' element={< CheckoutPage />} />
                            <Route path='/order-confirmation' element={< OrderConfirmationPage />} />
                            <Route path='/payment/:_id' element={< Payment />} />
                        </> : null
                }

                {/* Admin Routes */}
                {
                    localStorage.getItem("login") && localStorage.getItem("role") !== "Buyer" ?
                        <>
                            <Route path='/admin' element={< AdminHomePage />} />

                            <Route path='/admin/maincategory' element={< AdminMaincategoryPage />} />
                            <Route path='/admin/maincategory/create' element={< AdminMaincategoryCreatePage />} />
                            <Route path='/admin/maincategory/edit/:_id' element={< AdminMaincategoryUpdatePage />} />

                            <Route path='/admin/subcategory' element={< AdminSubcategoryPage />} />
                            <Route path='/admin/subcategory/create' element={< AdminSubcategoryCreatePage />} />
                            <Route path='/admin/subcategory/edit/:_id' element={< AdminSubcategoryUpdatePage />} />

                            <Route path='/admin/brand' element={< AdminBrandPage />} />
                            <Route path='/admin/brand/create' element={< AdminBrandCreatePage />} />
                            <Route path='/admin/brand/edit/:_id' element={< AdminBrandUpdatePage />} />

                            <Route path='/admin/feature' element={< AdminFeaturePage />} />
                            <Route path='/admin/feature/create' element={< AdminFeatureCreatePage />} />
                            <Route path='/admin/feature/edit/:_id' element={< AdminFeatureUpdatePage />} />

                            <Route path='/admin/faq' element={< AdminFaqPage />} />
                            <Route path='/admin/faq/create' element={< AdminFaqCreatePage />} />
                            <Route path='/admin/faq/edit/:_id' element={< AdminFaqUpdatePage />} />

                            <Route path='/admin/product' element={< AdminProductPage />} />
                            <Route path='/admin/product/create' element={< AdminProductCreatePage />} />
                            <Route path='/admin/product/edit/:_id' element={< AdminProductUpdatePage />} />

                            <Route path='/admin/setting' element={< AdminSettingPage />} />

                            <Route path='/admin/newsletter' element={< AdminNewsletterPage />} />

                            <Route path='/admin/contactus' element={< AdminContactUsPage />} />
                            <Route path='/admin/contactus/show/:_id' element={< AdminContactUsShowPage />} />

                            <Route path='/admin/checkout' element={< AdminCheckoutPage />} />
                            <Route path='/admin/checkout/show/:_id' element={< AdminCheckoutShowPage />} />

                            {
                                localStorage.getItem("role") === "Super Admin" ?
                                    <>
                                        <Route path='/admin/user' element={< AdminUserPage />} />
                                        <Route path='/admin/user/create' element={< AdminUserCreatePage />} />
                                        <Route path='/admin/user/edit/:_id' element={< AdminUserUpdatePage />} />
                                    </> : null
                            }

                        </> : null
                }
                <Route path='/*' element={< ErrorPage />} />

            </Routes>
            <Footer />
        </BrowserRouter>
    )
}
