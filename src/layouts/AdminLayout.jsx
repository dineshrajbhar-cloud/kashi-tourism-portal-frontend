import {
  CalendarCheck,
  Image,
  LayoutDashboard,
  MapPin,
  MessageSquare,
  Users,
  HandCoins
} from 'lucide-react'

import SidebarLayout from './SidebarLayout'

const LINKS = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/places', label: 'Destinations', icon: MapPin },
  { to: '/admin/gallery', label: 'Gallery', icon: Image },
  { to: '/admin/users', label: 'Users', icon: Users },
  { to: '/admin/feedback', label: 'Feedback', icon: MessageSquare },
  { to: '/admin/donations', label: 'Donations', icon: HandCoins },
  { to: '/admin/bookings', label: 'Bookings', icon: CalendarCheck },
  // { to: '/admin/bookings', label: 'Bookings', icon: CalendarCheck, soon: true },
]

export default function AdminLayout() {
  return (
    <SidebarLayout
      title="Kashi Admin"
      subtitle="Control room"
      links={LINKS}
    />
  )
}


// import { CalendarCheck, Image, LayoutDashboard, MapPin, MessageSquare, Users } from 'lucide-react'
// import SidebarLayout from './SidebarLayout'
// import {
//   CalendarCheck,
//   Image,
//   LayoutDashboard,
//   MapPin,
//   MessageSquare,
//   Users,
//   HandCoins
// } from 'lucide-react'

// const LINKS = [
//   { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
//   { to: '/admin/places', label: 'Destinations', icon: MapPin },
//   { to: '/admin/gallery', label: 'Gallery', icon: Image },
//   { to: '/admin/users', label: 'Users', icon: Users },
//   { to: '/admin/feedback', label: 'Feedback', icon: MessageSquare },
//   { to: '/admin/bookings', label: 'Bookings', icon: CalendarCheck, soon: true },
//   { to: '/admin/donations', label: 'Donations', icon: HandCoins },
// ]

// export default function AdminLayout() {
//   return <SidebarLayout title="Kashi Admin" subtitle="Control room" links={LINKS} />
// }
