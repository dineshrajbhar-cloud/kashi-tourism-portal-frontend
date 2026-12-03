import { useState } from 'react'
import FormAlert from '@/components/FormAlert'
import Button from '@/components/ui/Button'
import { SelectField, TextArea, TextField } from '@/components/ui/fields'
import Modal from '@/components/ui/Modal'
import { useForm } from '@/hooks/useForm'
import { useToast } from '@/hooks/useToast'
import { placeService } from '@/services/placeService'
import { getErrorMessage, getFieldErrors } from '@/utils/errors'
import { PLACE_TYPES } from '@/utils/placeTypes'
import { validatePlace } from '@/utils/validators'

const TYPE_OPTIONS = PLACE_TYPES.map((item) => ({
  value: item.value,
  label: item.label,
}))

const BOOKING_AVAILABILITY_OPTIONS = [
  { value: 'true', label: 'Enabled' },
  { value: 'false', label: 'Disabled' },
]

const BOOKING_TYPE_OPTIONS = [
  { value: 'FREE', label: 'Free Tour' },
  { value: 'PAID', label: 'Paid Tour' },
]

const emptyValues = {
  name: '',
  type: '',
  shortDescription: '',
  description: '',
  imageUrl: '',
  sourceUrl: '',
  latitude: '',
  longitude: '',
  bookingAvailable: 'false',
  bookingType: 'FREE',
  pricePerPerson: '0',
}

function toFormValues(place) {
  if (!place) return emptyValues

  return {
    name: place.name ?? '',
    type: place.type ?? '',
    shortDescription: place.shortDescription ?? '',
    description: place.description ?? '',
    imageUrl: place.imageUrl ?? '',
    sourceUrl: place.sourceUrl ?? '',
    latitude: place.latitude != null ? String(place.latitude) : '',
    longitude: place.longitude != null ? String(place.longitude) : '',
    bookingAvailable: place.bookingAvailable ? 'true' : 'false',
    bookingType: place.bookingType ?? 'FREE',
    pricePerPerson:
      place.pricePerPerson != null
        ? String(place.pricePerPerson)
        : '0',
  }
}

function toPayload(values) {
  const optional = (value) => (value.trim() ? value.trim() : null)
  const coordinate = (value) =>
    String(value).trim() ? Number(value) : null

  return {
    name: values.name.trim(),
    type: values.type,
    shortDescription: values.shortDescription.trim(),
    description: optional(values.description),
    imageUrl: optional(values.imageUrl),
    sourceUrl: optional(values.sourceUrl),
    latitude: coordinate(values.latitude),
    longitude: coordinate(values.longitude),

    bookingAvailable: values.bookingAvailable === 'true',
    bookingType: values.bookingType,
    pricePerPerson:
      values.bookingType === 'FREE'
        ? 0
        : Number(values.pricePerPerson),
  }
}

function PlaceForm({ place, onSaved, onCancel }) {
  const toast = useToast()

  const form = useForm({
    initialValues: toFormValues(place),
    validate: validatePlace,
  })

  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState('')

  const isEditing = Boolean(place)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setFormError('')

    if (!form.runValidation()) return

    // Validate paid tour price
    if (form.values.bookingType === 'PAID') {
      const price = Number(form.values.pricePerPerson)

      if (
        !form.values.pricePerPerson.trim() ||
        !Number.isFinite(price) ||
        price <= 0 ||
        !/^\d+(\.\d{1,2})?$/.test(form.values.pricePerPerson.trim())
      ) {
        setFormError(
          'Please enter a valid price greater than zero with at most 2 decimal places.',
        )
        return
      }
    }

    setSubmitting(true)

    try {
      const payload = toPayload(form.values)

      const saved = isEditing
        ? await placeService.update(place.id, payload)
        : await placeService.create(payload)

      toast.success(
        isEditing
          ? `"${saved.name}" was updated.`
          : `"${saved.name}" was added.`,
      )

      onSaved(saved)
    } catch (error) {
      form.setServerErrors(getFieldErrors(error))
      setFormError(
        getErrorMessage(error, 'Could not save this place.'),
      )
    } finally {
      setSubmitting(false)
    }
  }

  const { values, errors, handleChange } = form

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">

      <FormAlert message={formError} />

      {/* Basic Information */}
      <div className="grid gap-5 sm:grid-cols-[1fr_11rem]">

        <TextField
          label="Name"
          name="name"
          required
          value={values.name}
          onChange={handleChange}
          error={errors.name}
        />

        <SelectField
          label="Type"
          name="type"
          required
          placeholder="Select type"
          options={TYPE_OPTIONS}
          value={values.type}
          onChange={handleChange}
          error={errors.type}
        />

      </div>

      {/* Descriptions */}
      <TextArea
        label="Short description"
        name="shortDescription"
        rows={2}
        required
        hint={`${values.shortDescription.length} / 500. Shown on cards.`}
        value={values.shortDescription}
        onChange={handleChange}
        error={errors.shortDescription}
      />

      <TextArea
        label="Full description"
        name="description"
        rows={6}
        hint="Optional. Separate paragraphs with a blank line."
        value={values.description}
        onChange={handleChange}
        error={errors.description}
      />

      {/* Images and Sources */}
      <TextField
        label="Image URL"
        name="imageUrl"
        type="url"
        placeholder="https://"
        hint="Optional. Without one, an illustration is shown."
        value={values.imageUrl}
        onChange={handleChange}
        error={errors.imageUrl}
      />

      <TextField
        label="Source URL"
        name="sourceUrl"
        type="url"
        placeholder="https://"
        hint="Optional. A page to learn more."
        value={values.sourceUrl}
        onChange={handleChange}
        error={errors.sourceUrl}
      />

      {/* Coordinates */}
      <div className="grid gap-5 sm:grid-cols-2">

        <TextField
          label="Latitude"
          name="latitude"
          inputMode="decimal"
          placeholder="e.g. 25.3109"
          value={values.latitude}
          onChange={handleChange}
          error={errors.latitude}
        />

        <TextField
          label="Longitude"
          name="longitude"
          inputMode="decimal"
          placeholder="e.g. 83.0107"
          value={values.longitude}
          onChange={handleChange}
          error={errors.longitude}
        />

      </div>

      {/* Booking Configuration */}
      <div className="space-y-5 border-t border-sand-200 pt-5">

        <div>
          <h3 className="text-lg font-semibold text-night-900">
            Booking Configuration
          </h3>

          <p className="mt-1 text-sm text-muted">
            Configure whether visitors can book this destination.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">

          {/* Booking Availability */}
          <SelectField
            label="Booking Availability"
            name="bookingAvailable"
            required
            options={BOOKING_AVAILABILITY_OPTIONS}
            value={values.bookingAvailable}
            onChange={handleChange}
          />

          {/* Booking Type */}
          <SelectField
            label="Booking Type"
            name="bookingType"
            required
            options={BOOKING_TYPE_OPTIONS}
            value={values.bookingType}
            onChange={handleChange}
          />

        </div>

        {/* Price Per Person */}
        {values.bookingType === 'PAID' ? (

          <TextField
            label="Price Per Person (₹)"
            name="pricePerPerson"
            type="number"
            required
            min="0.01"
            step="0.01"
            placeholder="e.g. 200"
            hint="Enter the booking price for one visitor."
            value={values.pricePerPerson}
            onChange={handleChange}
          />

        ) : (

          <div className="rounded-xl border border-green-200 bg-green-50 p-4">

            <p className="text-sm font-semibold text-green-800">
              Free Tour
            </p>

            <p className="mt-1 text-sm text-green-700">
              No payment is required. Price per person will automatically
              be set to ₹0.
            </p>

          </div>

        )}

      </div>

      {/* Form Actions */}
      <div className="flex flex-col-reverse gap-3 border-t border-sand-200 pt-5 sm:flex-row sm:justify-end">

        <Button
          variant="outline"
          onClick={onCancel}
          disabled={submitting}
        >
          Cancel
        </Button>

        <Button
          type="submit"
          loading={submitting}
        >
          {isEditing ? 'Save changes' : 'Add place'}
        </Button>

      </div>

    </form>
  )
}

/**
 * `place` is null when adding a new one.
 * The form mounts fresh each time the modal opens.
 */
export default function PlaceFormModal({
  open,
  place,
  onClose,
  onSaved,
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      size="lg"
      title={place ? 'Edit place' : 'Add a place'}
      description="Ghats and temples shown on the public site."
    >
      <PlaceForm
        place={place}
        onSaved={onSaved}
        onCancel={onClose}
      />
    </Modal>
  )
}

// import { useState } from 'react'
// import FormAlert from '@/components/FormAlert'
// import Button from '@/components/ui/Button'
// import { SelectField, TextArea, TextField } from '@/components/ui/fields'
// import Modal from '@/components/ui/Modal'
// import { useForm } from '@/hooks/useForm'
// import { useToast } from '@/hooks/useToast'
// import { placeService } from '@/services/placeService'
// import { getErrorMessage, getFieldErrors } from '@/utils/errors'
// import { PLACE_TYPES } from '@/utils/placeTypes'
// import { validatePlace } from '@/utils/validators'

// const TYPE_OPTIONS = PLACE_TYPES.map((item) => ({ value: item.value, label: item.label }))

// const emptyValues = {
//   name: '', type: '', shortDescription: '', description: '', imageUrl: '', sourceUrl: '', latitude: '', longitude: '',
//   bookingAvailable: 'false',
//   bookingType: 'FREE',
//   pricePerPerson: '0',
// }

// function toFormValues(place) {
//   if (!place) return emptyValues
//   return {
//     name: place.name ?? '',
//     type: place.type ?? '',
//     shortDescription: place.shortDescription ?? '',
//     description: place.description ?? '',
//     imageUrl: place.imageUrl ?? '',
//     sourceUrl: place.sourceUrl ?? '',
//     latitude: place.latitude != null ? String(place.latitude) : '',
//     longitude: place.longitude != null ? String(place.longitude) : '',
//     bookingAvailable: place.bookingAvailable ? 'true' : 'false',
//     bookingType: place.bookingType ?? 'FREE',
//     pricePerPerson: place.pricePerPerson != null
//       ? String(place.pricePerPerson)
//       : '0',
//   }
// }

// function toPayload(values) {
//   const optional = (value) => (value.trim() ? value.trim() : null)
//   const coordinate = (value) => (String(value).trim() ? Number(value) : null)
//   return {
//     name: values.name.trim(),
//     type: values.type,
//     shortDescription: values.shortDescription.trim(),
//     description: optional(values.description),
//     imageUrl: optional(values.imageUrl),
//     sourceUrl: optional(values.sourceUrl),
//     latitude: coordinate(values.latitude),
//     longitude: coordinate(values.longitude),
//     bookingAvailable: values.bookingAvailable === 'true',
//     bookingType: values.bookingType,
//     pricePerPerson: values.bookingType === 'FREE'
//       ? 0
//       : Number(values.pricePerPerson),
//   }
// }

// function PlaceForm({ place, onSaved, onCancel }) {
//   const toast = useToast()
//   const form = useForm({ initialValues: toFormValues(place), validate: validatePlace })
//   const [submitting, setSubmitting] = useState(false)
//   const [formError, setFormError] = useState('')
//   const isEditing = Boolean(place)

//   const handleSubmit = async (event) => {
//     event.preventDefault()
//     setFormError('')
//     if (!form.runValidation()) return

//     setSubmitting(true)
//     try {
//       const payload = toPayload(form.values)
//       const saved = isEditing ? await placeService.update(place.id, payload) : await placeService.create(payload)
//       toast.success(isEditing ? `"${saved.name}" was updated.` : `"${saved.name}" was added.`)
//       onSaved(saved)
//     } catch (error) {
//       form.setServerErrors(getFieldErrors(error))
//       setFormError(getErrorMessage(error, 'Could not save this place.'))
//     } finally {
//       setSubmitting(false)
//     }
//   }

//   const { values, errors, handleChange } = form

//   return (
//     <form onSubmit={handleSubmit} noValidate className="space-y-5">
//       <FormAlert message={formError} />
//       <div className="grid gap-5 sm:grid-cols-[1fr_11rem]">
//         <TextField label="Name" name="name" required value={values.name} onChange={handleChange} error={errors.name} />
//         <SelectField label="Type" name="type" required placeholder="Select type" options={TYPE_OPTIONS} value={values.type} onChange={handleChange} error={errors.type} />
//       </div>
//       <TextArea
//         label="Short description"
//         name="shortDescription"
//         rows={2}
//         required
//         hint={`${values.shortDescription.length} / 500. Shown on cards.`}
//         value={values.shortDescription}
//         onChange={handleChange}
//         error={errors.shortDescription}
//       />
//       <TextArea
//         label="Full description"
//         name="description"
//         rows={6}
//         hint="Optional. Separate paragraphs with a blank line."
//         value={values.description}
//         onChange={handleChange}
//         error={errors.description}
//       />
//       <TextField label="Image URL" name="imageUrl" type="url" placeholder="https://" hint="Optional. Without one, an illustration is shown." value={values.imageUrl} onChange={handleChange} error={errors.imageUrl} />
//       <TextField label="Source URL" name="sourceUrl" type="url" placeholder="https://" hint="Optional. A page to learn more." value={values.sourceUrl} onChange={handleChange} error={errors.sourceUrl} />
//       <div className="grid gap-5 sm:grid-cols-2">
//         <TextField label="Latitude" name="latitude" inputMode="decimal" placeholder="e.g. 25.3109" value={values.latitude} onChange={handleChange} error={errors.latitude} />
//         <TextField label="Longitude" name="longitude" inputMode="decimal" placeholder="e.g. 83.0107" value={values.longitude} onChange={handleChange} error={errors.longitude} />
//       </div>
//       <div className="flex flex-col-reverse gap-3 border-t border-sand-200 pt-5 sm:flex-row sm:justify-end">
//         <Button variant="outline" onClick={onCancel} disabled={submitting}>Cancel</Button>
//         <Button type="submit" loading={submitting}>{isEditing ? 'Save changes' : 'Add place'}</Button>
//       </div>
//     </form>
//   )
// }

// /** `place` is null when adding a new one. The form mounts fresh each time the modal opens. */
// export default function PlaceFormModal({ open, place, onClose, onSaved }) {
//   return (
//     <Modal open={open} onClose={onClose} size="lg" title={place ? 'Edit place' : 'Add a place'} description="Ghats and temples shown on the public site.">
//       <PlaceForm place={place} onSaved={onSaved} onCancel={onClose} />
//     </Modal>
//   )
// }
