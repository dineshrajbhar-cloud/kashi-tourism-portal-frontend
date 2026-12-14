import {
  CalendarDays,
  Mail,
  MapPin,
  ShieldCheck,
  User,
  UserRound,
} from 'lucide-react'

import Badge from '@/components/ui/Badge'
import { useAuth } from '@/hooks/useAuth'
import { usePageTitle } from '@/hooks/usePageTitle'
import { formatDate } from '@/utils/format'
import { GENDERS } from '@/utils/validators'

function Detail({ icon: Icon, label, children }) {
  return (
    <div className="flex items-start gap-4 border-b border-sand-200 py-5 last:border-b-0 dark:border-white/10">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sand-100 text-night-600 dark:bg-white/10 dark:text-slate-200">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>

      <div className="min-w-0">
        <dt className="text-xs font-bold tracking-[0.14em] text-muted uppercase dark:text-slate-400">
          {label}
        </dt>

        <dd className="mt-1 break-words text-base font-semibold text-night-900 dark:text-white">
          {children}
        </dd>
      </div>
    </div>
  )
}

export default function Profile() {
  usePageTitle('My profile')

  const { user } = useAuth()

  const gender = GENDERS.find(
    (item) => item.value === user.gender
  )?.label

  return (
    <>
      {/* Page Heading */}

      <h1 className="text-3xl font-semibold text-night-900 dark:text-white sm:text-4xl">
        My profile
      </h1>

      <p className="mt-2 text-sm text-muted dark:text-slate-400">
        The details saved on your account.
      </p>

      {/* Profile Content */}

      <div className="mt-8 grid gap-6 lg:grid-cols-[20rem_1fr]">

        {/* Profile Card */}

        <div className="flex flex-col items-center rounded-3xl bg-white p-8 text-center shadow-soft ring-1 ring-sand-200 transition-colors duration-300 dark:bg-night-900 dark:ring-white/10">

          {/* Profile Avatar */}

          <span className="flex h-24 w-24 items-center justify-center rounded-full bg-linear-to-br from-saffron-400 to-saffron-600 font-display text-4xl font-semibold text-night-950">
            {user.name.charAt(0).toUpperCase()}
          </span>

          <p className="mt-5 text-xl font-semibold text-night-900 dark:text-white">
            {user.name}
          </p>

          <p className="mt-1 break-all text-sm text-muted dark:text-slate-400">
            {user.email}
          </p>

          <Badge
            tone={user.role === 'ADMIN' ? 'saffron' : 'ganga'}
            className="mt-4"
          >
            {user.role === 'ADMIN' ? 'Administrator' : 'Member'}
          </Badge>
        </div>

        {/* Profile Details Card */}

        <dl className="rounded-3xl bg-white px-7 py-2 shadow-soft ring-1 ring-sand-200 transition-colors duration-300 dark:bg-night-900 dark:ring-white/10 sm:px-9">

          <Detail icon={User} label="Full name">
            {user.name}
          </Detail>

          <Detail icon={Mail} label="Email">
            {user.email}
          </Detail>

          <Detail icon={MapPin} label="City">
            {user.city || (
              <span className="font-normal text-muted dark:text-slate-400">
                Not provided
              </span>
            )}
          </Detail>

          <Detail icon={UserRound} label="Gender">
            {gender || (
              <span className="font-normal text-muted dark:text-slate-400">
                Not provided
              </span>
            )}
          </Detail>

          <Detail icon={ShieldCheck} label="Account type">
            {user.role === 'ADMIN' ? 'Administrator' : 'Member'}
          </Detail>

          <Detail icon={CalendarDays} label="Member since">
            {formatDate(user.createdAt)}
          </Detail>

        </dl>
      </div>

      {/* Footer Information */}

      <p className="mt-6 text-xs leading-relaxed text-muted dark:text-slate-400">
        Editing profile details and changing the password are not available yet because the backend does not provide those actions.
      </p>
    </>
  )
}

// import { CalendarDays, Mail, MapPin, ShieldCheck, User, UserRound } from 'lucide-react'
// import Badge from '@/components/ui/Badge'
// import { useAuth } from '@/hooks/useAuth'
// import { usePageTitle } from '@/hooks/usePageTitle'
// import { formatDate } from '@/utils/format'
// import { GENDERS } from '@/utils/validators'

// function Detail({ icon: Icon, label, children }) {
//   return (
//     <div className="flex items-start gap-4 border-b border-sand-200 py-5 last:border-b-0">
//       <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sand-100 text-night-600">
//         <Icon className="h-5 w-5" aria-hidden="true" />
//       </span>
//       <div className="min-w-0">
//         <dt className="text-xs font-bold tracking-[0.14em] text-muted uppercase">{label}</dt>
//         <dd className="mt-1 break-words text-base font-semibold text-night-900">{children}</dd>
//       </div>
//     </div>
//   )
// }

// export default function Profile() {
//   usePageTitle('My profile')
//   const { user } = useAuth()
//   const gender = GENDERS.find((item) => item.value === user.gender)?.label

//   return (
//     <>
//       <h1 className="text-3xl font-semibold text-night-900 sm:text-4xl">My profile</h1>
//       <p className="mt-2 text-sm text-muted">The details saved on your account.</p>

//       <div className="mt-8 grid gap-6 lg:grid-cols-[20rem_1fr]">
//         <div className="flex flex-col items-center rounded-3xl bg-white p-8 text-center shadow-soft ring-1 ring-sand-200">
//           <span className="flex h-24 w-24 items-center justify-center rounded-full bg-linear-to-br from-saffron-400 to-saffron-600 font-display text-4xl font-semibold text-night-950">
//             {user.name.charAt(0).toUpperCase()}
//           </span>
//           <p className="mt-5 text-xl font-semibold text-night-900">{user.name}</p>
//           <p className="mt-1 text-sm break-all text-muted">{user.email}</p>
//           <Badge tone={user.role === 'ADMIN' ? 'saffron' : 'ganga'} className="mt-4">
//             {user.role === 'ADMIN' ? 'Administrator' : 'Member'}
//           </Badge>
//         </div>

//         <dl className="rounded-3xl bg-white px-7 py-2 shadow-soft ring-1 ring-sand-200 sm:px-9">
//           <Detail icon={User} label="Full name">{user.name}</Detail>
//           <Detail icon={Mail} label="Email">{user.email}</Detail>
//           <Detail icon={MapPin} label="City">{user.city || <span className="font-normal text-muted">Not provided</span>}</Detail>
//           <Detail icon={UserRound} label="Gender">{gender || <span className="font-normal text-muted">Not provided</span>}</Detail>
//           <Detail icon={ShieldCheck} label="Account type">{user.role === 'ADMIN' ? 'Administrator' : 'Member'}</Detail>
//           <Detail icon={CalendarDays} label="Member since">{formatDate(user.createdAt)}</Detail>
//         </dl>
//       </div>

//       <p className="mt-6 text-xs leading-relaxed text-muted">
//         Editing profile details and changing the password are not available yet because the backend does not provide those actions.
//       </p>
//     </>
//   )
// }
