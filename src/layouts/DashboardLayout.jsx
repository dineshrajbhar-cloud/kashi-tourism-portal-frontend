import { CalendarCheck, LayoutDashboard, User } from 'lucide-react'
import SidebarLayout from './SidebarLayout'

const LINKS = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/dashboard/profile', label: 'Profile', icon: User },
  { to: '/dashboard/bookings', label: 'My bookings', icon: CalendarCheck, soon: true },
]

export default function DashboardLayout() {
  return <SidebarLayout title="My Kashi" subtitle="Account" links={LINKS} />
}
