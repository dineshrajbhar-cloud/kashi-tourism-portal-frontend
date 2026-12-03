import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Toaster } from 'sonner'

import AdminRoute from '@/components/AdminRoute'
import ProtectedRoute from '@/components/ProtectedRoute'
import ScrollToTop from '@/components/ScrollToTop'
import { PageLoader } from '@/components/ui/Skeleton'

import AdminLayout from '@/layouts/AdminLayout'
import DashboardLayout from '@/layouts/DashboardLayout'
import PublicLayout from '@/layouts/PublicLayout'

import About from '@/pages/About'
import Contact from '@/pages/Contact'
import DestinationDetails from '@/pages/DestinationDetails'
import Destinations from '@/pages/Destinations'
import Forbidden from '@/pages/Forbidden'
import Gallery from '@/pages/Gallery'
import Home from '@/pages/Home'
import Login from '@/pages/Login'
import NotFound from '@/pages/NotFound'
import Register from '@/pages/Register'
import Donation from '@/pages/Donation'

// Admin pages - Lazy Loading
const AdminDonations = lazy(() => import('@/pages/admin/AdminDonations'))
const AdminOverview = lazy(() => import('@/pages/admin/AdminOverview'))
const AdminPlaces = lazy(() => import('@/pages/admin/AdminPlaces'))
const AdminGallery = lazy(() => import('@/pages/admin/AdminGallery'))
const AdminUsers = lazy(() => import('@/pages/admin/AdminUsers'))
const AdminFeedback = lazy(() => import('@/pages/admin/AdminFeedback'))
const AdminBookings = lazy(() => import('@/pages/admin/AdminBookings'))

// Dashboard pages - Lazy Loading
const DashboardHome = lazy(() => import('@/pages/dashboard/DashboardHome'))
const Profile = lazy(() => import('@/pages/dashboard/Profile'))
const Bookings = lazy(() => import('@/pages/dashboard/Bookings'))
const BookingDetails = lazy(() => import('@/pages/dashboard/BookingDetails'))

export default function App() {
  return (
    <>
      {/* Global Toast Notifications */}
      <Toaster
        position="top-right"
        richColors
        closeButton
        duration={4000}
        expand={false}
        visibleToasts={4}
      />

      <ScrollToTop />

      <Suspense fallback={<PageLoader />}>
        <Routes>

          {/* Public Routes */}
          <Route element={<PublicLayout />}>
            <Route index element={<Home />} />

            <Route path="destinations" element={<Destinations />} />
            <Route path="destinations/:id" element={<DestinationDetails />} />

            <Route path="gallery" element={<Gallery />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />

            <Route path="donation" element={<Donation />} />

            <Route path="forbidden" element={<Forbidden />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          {/* Authentication Routes */}
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />

          {/* User Dashboard Routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="dashboard" element={<DashboardLayout />}>
              <Route index element={<DashboardHome />} />
              <Route path="profile" element={<Profile />} />
              <Route path="bookings" element={<Bookings />} />
              <Route path="bookings/:id" element={<BookingDetails />} />
            </Route>
          </Route>

          {/* Admin Routes */}
          <Route element={<AdminRoute />}>
            <Route path="admin" element={<AdminLayout />}>
              <Route index element={<AdminOverview />} />
              <Route path="places" element={<AdminPlaces />} />
              <Route path="gallery" element={<AdminGallery />} />
              <Route path="users" element={<AdminUsers />} />
              <Route path="feedback" element={<AdminFeedback />} />
              <Route path="donations" element={<AdminDonations />} />
              <Route path="bookings" element={<AdminBookings />} />
            </Route>
          </Route>

        </Routes>
      </Suspense>
    </>
  )
}

// import { lazy, Suspense } from 'react'
// import { Route, Routes } from 'react-router-dom'
// import AdminRoute from '@/components/AdminRoute'
// import ProtectedRoute from '@/components/ProtectedRoute'
// import ScrollToTop from '@/components/ScrollToTop'
// import { PageLoader } from '@/components/ui/Skeleton'
// import AdminLayout from '@/layouts/AdminLayout'
// import DashboardLayout from '@/layouts/DashboardLayout'
// import PublicLayout from '@/layouts/PublicLayout'
// import About from '@/pages/About'
// import Contact from '@/pages/Contact'
// import DestinationDetails from '@/pages/DestinationDetails'
// import Destinations from '@/pages/Destinations'
// import Forbidden from '@/pages/Forbidden'
// import Gallery from '@/pages/Gallery'
// import Home from '@/pages/Home'
// import Login from '@/pages/Login'
// import NotFound from '@/pages/NotFound'
// import Register from '@/pages/Register'
// import Donation from '@/pages/Donation'
// import { Toaster } from 'sonner'

// const AdminDonations = lazy(() => import('@/pages/admin/AdminDonations'))
// // Signed-in areas are loaded on demand so visitors to the public site do not download them.
// const DashboardHome = lazy(() => import('@/pages/dashboard/DashboardHome'))
// const Profile = lazy(() => import('@/pages/dashboard/Profile'))
// const Bookings = lazy(() => import('@/pages/dashboard/Bookings'))
// const BookingDetails = lazy(() => import('@/pages/dashboard/BookingDetails'))
// const AdminOverview = lazy(() => import('@/pages/admin/AdminOverview'))
// const AdminPlaces = lazy(() => import('@/pages/admin/AdminPlaces'))
// const AdminGallery = lazy(() => import('@/pages/admin/AdminGallery'))
// const AdminUsers = lazy(() => import('@/pages/admin/AdminUsers'))
// const AdminFeedback = lazy(() => import('@/pages/admin/AdminFeedback'))
// const AdminBookings = lazy(() => import('@/pages/admin/AdminBookings'))

// export default function App() {
//   return (
//     <>
//       <ScrollToTop />
//       <Suspense fallback={<PageLoader />}>
//         <Routes>
//           <Route element={<PublicLayout />}>
//             <Route index element={<Home />} />
//             <Route path="destinations" element={<Destinations />} />
//             <Route path="destinations/:id" element={<DestinationDetails />} />
//             <Route path="gallery" element={<Gallery />} />
//             <Route path="about" element={<About />} />
//             <Route path="contact" element={<Contact />} />
//             <Route path="forbidden" element={<Forbidden />} />
//             <Route path="*" element={<NotFound />} />
//             <Route path="/donation" element={<Donation />} />
//           </Route>

//           <Route path="login" element={<Login />} />
//           <Route path="register" element={<Register />} />

//           <Route element={<ProtectedRoute />}>
//             <Route path="dashboard" element={<DashboardLayout />}>
//               <Route index element={<DashboardHome />} />
//               <Route path="profile" element={<Profile />} />
//               <Route path="bookings" element={<Bookings />} />
//               <Route path="bookings/:id" element={<BookingDetails />} />
//             </Route>
//           </Route>

//           <Route element={<AdminRoute />}>
//             <Route path="admin" element={<AdminLayout />}>
//               <Route index element={<AdminOverview />} />
//               <Route path="places" element={<AdminPlaces />} />
//               <Route path="gallery" element={<AdminGallery />} />
//               <Route path="users" element={<AdminUsers />} />
//               <Route path="feedback" element={<AdminFeedback />} />
//               <Route path="donations" element={<AdminDonations />} />
//               <Route path="bookings" element={<AdminBookings />} />
//             </Route>
//           </Route>
//         </Routes>
//       </Suspense>
//     </>
//   )
// }
