import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import HeroScene from '@/components/art/HeroScene'
import Logo from '@/components/Logo'

/** Two-panel layout shared by the sign-in and registration pages. */
export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="grid min-h-dvh bg-white text-night-900 dark:bg-night-950 dark:text-white lg:grid-cols-[1.05fr_1fr]">
      
      {/* Left Hero Section */}
      <div className="relative hidden overflow-hidden bg-night-950 lg:block">
        <HeroScene className="absolute inset-0 h-full w-full" />

        <div className="absolute inset-0 bg-linear-to-t from-night-950/90 via-night-950/20 to-night-950/60" />

        <div className="relative flex h-full flex-col justify-between p-12">
          <Link to="/" className="flex items-center gap-3">
            <Logo className="h-11 w-11" />
            <span className="font-display text-2xl font-semibold text-white">
              Kashi
            </span>
          </Link>

          <div className="max-w-md">
            <p className="font-display text-4xl leading-tight font-semibold text-white">
              The oldest city, always beginning again.
            </p>

            <p className="mt-4 text-sm leading-relaxed text-night-100">
              Sign in to keep your account details together and be ready for upcoming features of the portal.
            </p>
          </div>
        </div>
      </div>

      {/* Right Form Section */}
      <div className="flex flex-col bg-white px-5 py-8 dark:bg-night-950 sm:px-10">
        
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-night-700 hover:text-night-900 dark:text-night-200 dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to website
          </Link>

          <Link
            to="/"
            className="lg:hidden"
            aria-label="Kashi Tourism Portal home"
          >
            <Logo className="h-9 w-9" />
          </Link>
        </div>

        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
          <h1 className="text-3xl font-semibold text-night-900 dark:text-white sm:text-4xl">
            {title}
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-muted dark:text-night-300">
            {subtitle}
          </p>

          <div className="mt-8">
            {children}
          </div>

          <div className="mt-8 text-center text-sm text-muted dark:text-night-300">
            {footer}
          </div>
        </div>
      </div>
    </div>
  )
}


// import { Link } from 'react-router-dom'
// import { ArrowLeft } from 'lucide-react'
// import HeroScene from '@/components/art/HeroScene'
// import Logo from '@/components/Logo'

// /** Two-panel layout shared by the sign-in and registration pages. */
// export default function AuthShell({ title, subtitle, children, footer }) {
//   return (
//     <div className="grid min-h-dvh lg:grid-cols-[1.05fr_1fr]">
//       <div className="relative hidden overflow-hidden bg-night-950 lg:block">
//         <HeroScene className="absolute inset-0 h-full w-full" />
//         <div className="absolute inset-0 bg-linear-to-t from-night-950/90 via-night-950/20 to-night-950/60" />
//         <div className="relative flex h-full flex-col justify-between p-12">
//           <Link to="/" className="flex items-center gap-3">
//             <Logo className="h-11 w-11" />
//             <span className="font-display text-2xl font-semibold text-white">Kashi</span>
//           </Link>
//           <div className="max-w-md">
//             <p className="font-display text-4xl leading-tight font-semibold text-white">
//               The oldest city, always beginning again.
//             </p>
//             <p className="mt-4 text-sm leading-relaxed text-night-100">
//               Sign in to keep your account details together and be ready for upcoming features of the portal.
//             </p>
//           </div>
//         </div>
//       </div>

//       <div className="flex flex-col px-5 py-8 sm:px-10">
//         <div className="flex items-center justify-between">
//           <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-night-700 hover:text-night-900">
//             <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to website
//           </Link>
//           <Link to="/" className="lg:hidden" aria-label="Kashi Tourism Portal home">
//             <Logo className="h-9 w-9" />
//           </Link>
//         </div>

//         <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
//           <h1 className="text-3xl font-semibold text-night-900 sm:text-4xl">{title}</h1>
//           <p className="mt-3 text-sm leading-relaxed text-muted">{subtitle}</p>
//           <div className="mt-8">{children}</div>
//           <div className="mt-8 text-center text-sm text-muted">{footer}</div>
//         </div>
//       </div>
//     </div>
//   )
// }
