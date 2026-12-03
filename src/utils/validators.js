// These rules mirror the backend's Bean Validation annotations so people get instant feedback.
// The backend remains the source of truth: its field errors are also shown on the forms.

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const URL_PATTERN = /^https?:\/\/\S+$/i

export const GENDERS = [
  { value: 'MALE', label: 'Male' },
  { value: 'FEMALE', label: 'Female' },
  { value: 'OTHER', label: 'Other' },
]

function lengthError(value, label, min, max) {
  const length = value.trim().length

  if (length < min || length > max) {
    return min > 0
      ? `${label} must be between ${min} and ${max} characters`
      : `${label} must be at most ${max} characters`
  }

  return null
}

function validateEmail(value) {
  const email = value.trim()

  if (!email) return 'Email is required'
  if (!EMAIL_PATTERN.test(email) || email.length > 150) {
    return 'Enter a valid email address'
  }

  return null
}

function validatePhone(value) {
  const phone = (value || '').trim()

  if (!phone) {
    return 'Mobile number is required'
  }

  if (!/^[6-9]\d{9}$/.test(phone)) {
    return 'Enter a valid 10-digit Indian mobile number'
  }

  return null
}

function validateOptionalUrl(value, label) {
  const url = value.trim()

  if (!url) return null
  if (url.length > 500) return `${label} must be at most 500 characters`
  if (!URL_PATTERN.test(url)) {
    return `${label} must be a valid http or https URL`
  }

  return null
}

function validateCoordinate(value, label, limit) {
  const text = String(value ?? '').trim()

  if (!text) return null

  const number = Number(text)

  if (!Number.isFinite(number)) return `${label} must be a number`
  if (Math.abs(number) > limit) {
    return `${label} must be between -${limit} and ${limit}`
  }

  const decimals = text.split('.')[1]

  if (decimals && decimals.length > 7) {
    return `${label} can have at most 7 decimal places`
  }

  return null
}

function compact(errors) {
  return Object.fromEntries(
    Object.entries(errors).filter(([, message]) => message)
  )
}

export function validateRegister(values) {
  let password = null

  if (!values.password) {
    password = 'Password is required'
  } else if (values.password.length < 8 || values.password.length > 72) {
    password = 'Password must be between 8 and 72 characters'
  } else if (new TextEncoder().encode(values.password).length > 72) {
    password = 'Password must not be longer than 72 bytes'
  }

  return compact({
    name: values.name.trim()
      ? lengthError(values.name, 'Name', 2, 100)
      : 'Name is required',

    email: validateEmail(values.email),

    phone: validatePhone(values.phone),

    password,

    confirmPassword:
      values.confirmPassword !== values.password
        ? 'Passwords do not match'
        : null,

    city: lengthError(values.city, 'City', 0, 100),
  })
}

export function validateLogin(values) {
  return compact({
    email: validateEmail(values.email),
    password: values.password ? null : 'Password is required',
  })
}

export function validateFeedback(values) {
  return compact({
    name: values.name.trim()
      ? lengthError(values.name, 'Name', 0, 100)
      : 'Name is required',

    email: validateEmail(values.email),

    message: values.message.trim()
      ? lengthError(values.message, 'Message', 0, 2000)
      : 'Message is required',
  })
}

export function validatePlace(values) {
  return compact({
    name: values.name.trim()
      ? lengthError(values.name, 'Name', 0, 150)
      : 'Name is required',

    type: values.type ? null : 'Type is required (Ghat or Temple)',

    shortDescription: values.shortDescription.trim()
      ? lengthError(values.shortDescription, 'Short description', 0, 500)
      : 'Short description is required',

    description: lengthError(values.description, 'Description', 0, 10000),

    imageUrl: validateOptionalUrl(values.imageUrl, 'Image URL'),

    sourceUrl: validateOptionalUrl(values.sourceUrl, 'Source URL'),

    latitude: validateCoordinate(values.latitude, 'Latitude', 90),

    longitude: validateCoordinate(values.longitude, 'Longitude', 180),
  })
}

export function validateGalleryImage(values) {
  return compact({
    title: values.title.trim()
      ? lengthError(values.title, 'Title', 0, 150)
      : 'Title is required',

    imageUrl: values.imageUrl?.trim()
      ? validateOptionalUrl(values.imageUrl, 'Image URL')
      : undefined,

    caption: lengthError(values.caption, 'Caption', 0, 500),
  })
}



// // These rules mirror the backend's Bean Validation annotations so people get instant feedback.
// // The backend remains the source of truth: its field errors are also shown on the forms.
// const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
// const URL_PATTERN = /^https?:\/\/\S+$/i

// export const GENDERS = [
//   { value: 'MALE', label: 'Male' },
//   { value: 'FEMALE', label: 'Female' },
//   { value: 'OTHER', label: 'Other' },
// ]

// function lengthError(value, label, min, max) {
//   const length = value.trim().length
//   if (length < min || length > max) {
//     return min > 0 ? `${label} must be between ${min} and ${max} characters` : `${label} must be at most ${max} characters`
//   }
//   return null
// }

// function validateEmail(value) {
//   const email = value.trim()
//   if (!email) return 'Email is required'
//   if (!EMAIL_PATTERN.test(email) || email.length > 150) return 'Enter a valid email address'
//   return null
// }

// function validatePhone(value) {
//   const phone = (value || '').trim()

//   if (!phone) return null

//   if (!/^[6-9]\d{9}$/.test(phone)) {
//     return 'Enter a valid 10-digit Indian mobile number'
//   }

//   return null
// }

// function validateOptionalUrl(value, label) {
//   const url = value.trim()
//   if (!url) return null
//   if (url.length > 500) return `${label} must be at most 500 characters`
//   if (!URL_PATTERN.test(url)) return `${label} must be a valid http or https URL`
//   return null
// }

// function validateCoordinate(value, label, limit) {
//   const text = String(value ?? '').trim()
//   if (!text) return null
//   const number = Number(text)
//   if (!Number.isFinite(number)) return `${label} must be a number`
//   if (Math.abs(number) > limit) return `${label} must be between -${limit} and ${limit}`
//   const decimals = text.split('.')[1]
//   if (decimals && decimals.length > 7) return `${label} can have at most 7 decimal places`
//   return null
// }

// function compact(errors) {
//   return Object.fromEntries(Object.entries(errors).filter(([, message]) => message))
// }

// export function validateRegister(values) {
//   let password = null
//   if (!values.password) password = 'Password is required'
//   else if (values.password.length < 8 || values.password.length > 72) password = 'Password must be between 8 and 72 characters'
//   else if (new TextEncoder().encode(values.password).length > 72) password = 'Password must not be longer than 72 bytes'

//   return compact({
//     name: values.name.trim() ? lengthError(values.name, 'Name', 2, 100) : 'Name is required',
//     email: validateEmail(values.email),
//     email: validateEmail(values.email),
//     phone: validatePhone(values.phone),
//     password,
//     confirmPassword: values.confirmPassword !== values.password ? 'Passwords do not match' : null,
//     city: lengthError(values.city, 'City', 0, 100),
//   })
// }

// export function validateLogin(values) {
//   return compact({
//     email: validateEmail(values.email),
//     phone: validatePhone(values.phone),
//     password: values.password ? null : 'Password is required',
//   })
// }

// export function validateFeedback(values) {
//   return compact({
//     name: values.name.trim() ? lengthError(values.name, 'Name', 0, 100) : 'Name is required',
//     email: validateEmail(values.email),
//     message: values.message.trim() ? lengthError(values.message, 'Message', 0, 2000) : 'Message is required',
//   })
// }

// export function validatePlace(values) {
//   return compact({
//     name: values.name.trim() ? lengthError(values.name, 'Name', 0, 150) : 'Name is required',
//     type: values.type ? null : 'Type is required (Ghat or Temple)',
//     shortDescription: values.shortDescription.trim()
//       ? lengthError(values.shortDescription, 'Short description', 0, 500)
//       : 'Short description is required',
//     description: lengthError(values.description, 'Description', 0, 10000),
//     imageUrl: validateOptionalUrl(values.imageUrl, 'Image URL'),
//     sourceUrl: validateOptionalUrl(values.sourceUrl, 'Source URL'),
//     latitude: validateCoordinate(values.latitude, 'Latitude', 90),
//     longitude: validateCoordinate(values.longitude, 'Longitude', 180),
//   })
// }

// export function validateGalleryImage(values) {
//   return compact({
//     title: values.title.trim()
//       ? lengthError(values.title, 'Title', 0, 150)
//       : 'Title is required',

//     imageUrl: values.imageUrl?.trim()
//       ? validateOptionalUrl(values.imageUrl, 'Image URL')
//       : undefined,

//     caption: lengthError(values.caption, 'Caption', 0, 500),
//   })
// }
