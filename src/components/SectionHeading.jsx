import { cn } from '@/utils/cn'

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'dark',
  className,
}) {
  const centered = align === 'center'

  return (
    <div className={cn(centered && 'mx-auto text-center', 'max-w-2xl', className)}>
      {eyebrow && (
        <p
          className={cn(
            'mb-3 text-xs font-bold tracking-[0.2em] uppercase',
            tone === 'dark'
              ? 'text-saffron-700 dark:text-saffron-300'
              : 'text-saffron-300',
          )}
        >
          {eyebrow}
        </p>
      )}

      <h2
        className={cn(
          'text-3xl leading-tight font-semibold text-balance sm:text-4xl',
          tone === 'dark'
            ? 'text-night-900 dark:text-white'
            : 'text-white',
        )}
      >
        {title}
      </h2>

      {description && (
        <p
          className={cn(
            'mt-4 text-base leading-relaxed',
            tone === 'dark'
              ? 'text-muted dark:text-night-200'
              : 'text-night-100',
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}

// import { cn } from '@/utils/cn'

// export default function SectionHeading({ eyebrow, title, description, align = 'left', tone = 'dark', className }) {
//   const centered = align === 'center'
//   return (
//     <div className={cn(centered && 'mx-auto text-center', 'max-w-2xl', className)}>
//       {eyebrow && (
//         <p
//           className={cn(
//             'mb-3 text-xs font-bold tracking-[0.2em] uppercase',
//             tone === 'dark' ? 'text-saffron-700' : 'text-saffron-300',
//           )}
//         >
//           {eyebrow}
//         </p>
//       )}
//       <h2
//         className={cn(
//           'text-3xl leading-tight font-semibold text-balance sm:text-4xl',
//           tone === 'dark' ? 'text-night-900' : 'text-white',
//         )}
//       >
//         {title}
//       </h2>
//       {description && (
//         <p className={cn('mt-4 text-base leading-relaxed', tone === 'dark' ? 'text-muted' : 'text-night-100')}>
//           {description}
//         </p>
//       )}
//     </div>
//   )
// }
