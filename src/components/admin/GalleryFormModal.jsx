import { useState } from 'react'
import FormAlert from '@/components/FormAlert'
import Button from '@/components/ui/Button'
import { TextArea, TextField } from '@/components/ui/fields'
import Modal from '@/components/ui/Modal'
import { useForm } from '@/hooks/useForm'
import { useToast } from '@/hooks/useToast'
import { galleryService } from '@/services/galleryService'
import { getErrorMessage, getFieldErrors } from '@/utils/errors'
import { validateGalleryImage } from '@/utils/validators'

function GalleryForm({ image, onSaved, onCancel }) {
  const toast = useToast()
  const form = useForm({
    initialValues: { title: image?.title ?? '', imageUrl: image?.imageUrl ?? '', caption: image?.caption ?? '' },
    validate: validateGalleryImage,
  })
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState('')
  const isEditing = Boolean(image)

  const [imageSource, setImageSource] = useState('url')
  const [selectedFile, setSelectedFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState('')
  // const [submitting, setSubmitting] = useState(false)
  // const [formError, setFormError] = useState('')
  // const isEditing = Boolean(image)
  // const [selectedFile, setSelectedFile] = useState(null)
  // const [previewUrl, setPreviewUrl] = useState('')

   const handleSubmit = async (event) => {
    event.preventDefault()
    setFormError('')

    if (!form.runValidation()) return

    const { title, imageUrl, caption } = form.values

    // Validate Image URL
    if (imageSource === 'url') {
      if (!imageUrl?.trim()) {
        setFormError('Please enter an image URL.')
        return
      }

      try {
        const url = new URL(imageUrl.trim())

        if (!['http:', 'https:'].includes(url.protocol)) {
          setFormError('Only HTTP or HTTPS image URLs are allowed.')
          return
        }
      } catch {
        setFormError('Please enter a valid image URL.')
        return
      }
    }

    // Validate uploaded file
    if (imageSource === 'file') {
      if (!selectedFile) {
        setFormError('Please select an image.')
        return
      }

      const allowedTypes = [
        'image/jpeg',
        'image/png',
        'image/webp',
      ]

      if (!allowedTypes.includes(selectedFile.type)) {
        setFormError('Only JPG, PNG and WebP images are allowed.')
        return
      }

      if (selectedFile.size > 5 * 1024 * 1024) {
        setFormError('Image size must not exceed 5 MB.')
        return
      }

      if (isEditing) {
        setFormError('Replacing an existing image file is not supported yet.')
        return
      }
    }

    setSubmitting(true)

    try {
      let saved

      if (imageSource === 'file') {
        // Upload image from device
        const formData = new FormData()

        formData.append('title', title.trim())
        formData.append('caption', caption.trim())
        formData.append('file', selectedFile)

        saved = await galleryService.upload(formData)
      } else {
        // Add or update image using URL
        const payload = {
          title: title.trim(),
          imageUrl: imageUrl.trim(),
          caption: caption.trim() || null,
        }

        saved = isEditing
          ? await galleryService.update(image.id, payload)
          : await galleryService.create(payload)
      }

      toast.success(
        isEditing
          ? 'Image updated successfully.'
          : 'Image added successfully.'
      )

      onSaved(saved)
    } catch (error) {
      form.setServerErrors(getFieldErrors(error))
      setFormError(
        getErrorMessage(error, 'Could not save this image.')
      )
    } finally {
      setSubmitting(false)
    }
  }

  // const handleSubmit = async (event) => {
  //   event.preventDefault()
  //   setFormError('')
  //   if (!form.runValidation()) return

  //   const { title, imageUrl, caption } = form.values
  //   const payload = { title: title.trim(), imageUrl: imageUrl.trim(), caption: caption.trim() || null }

  //   setSubmitting(true)
  //   try {
  //     const saved = isEditing ? await galleryService.update(image.id, payload) : await galleryService.create(payload)
  //     toast.success(isEditing ? 'Image updated.' : 'Image added to the gallery.')
  //     onSaved(saved)
  //   } catch (error) {
  //     form.setServerErrors(getFieldErrors(error))
  //     setFormError(getErrorMessage(error, 'Could not save this image.'))
  //   } finally {
  //     setSubmitting(false)
  //   }
  // }

  const { values, errors, handleChange } = form

    return (
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <FormAlert message={formError} />

        {/* Title */}
        <TextField
          label="Title"
          name="title"
          required
          value={values.title}
          onChange={handleChange}
          error={errors.title}
        />

        {/* Image Source Selection */}
        <div className="space-y-3">
          <p className="text-sm font-medium">Choose Image Source</p>

          <div className="flex flex-wrap gap-5">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="imageSource"
                value="url"
                checked={imageSource === 'url'}
                onChange={() => {
                  setImageSource('url')
                  setSelectedFile(null)
                  setPreviewUrl('')
                }}
              />
              Image URL
            </label>

            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="imageSource"
                value="file"
                checked={imageSource === 'file'}
                onChange={() => setImageSource('file')}
              />
              Upload from Device
            </label>
          </div>

          {/* URL Option */}
          {imageSource === 'url' && (
            <TextField
              label="Image URL"
              name="imageUrl"
              type="url"
              required
              placeholder="https://example.com/image.jpg"
              hint="Paste a publicly accessible image URL."
              value={values.imageUrl}
              onChange={handleChange}
              error={errors.imageUrl}
            />
          )}

          {/* File Upload Option */}
          {imageSource === 'file' && (
            <div className="space-y-3">
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                required
                onChange={(event) => {
                  const file = event.target.files?.[0] ?? null

                  setSelectedFile(file)
                  setPreviewUrl(
                    file ? URL.createObjectURL(file) : ''
                  )
                }}
                className="block w-full rounded-lg border border-sand-200 p-3 text-sm"
              />

              <p className="text-sm text-gray-500">
                JPG, PNG or WebP. Maximum size: 5 MB.
              </p>

              {previewUrl && (
                <img
                  src={previewUrl}
                  alt="Selected image preview"
                  className="h-48 w-full rounded-lg object-cover"
                />
              )}
            </div>
          )}
        </div>

        {/* Caption */}
        <TextArea
          label="Caption"
          name="caption"
          rows={3}
          hint="Optional."
          value={values.caption}
          onChange={handleChange}
          error={errors.caption}
        />

        {/* Actions */}
        <div className="flex flex-col-reverse gap-3 border-t border-sand-200 pt-5 sm:flex-row sm:justify-end">
          <Button
            variant="outline"
            onClick={onCancel}
            disabled={submitting}
          >
            Cancel
          </Button>

          <Button type="submit" loading={submitting}>
            {isEditing ? 'Save changes' : 'Add image'}
          </Button>
        </div>
      </form>
  )

  // return (
  //   <form onSubmit={handleSubmit} noValidate className="space-y-5">
  //     <FormAlert message={formError} />
  //     <TextField label="Title" name="title" required value={values.title} onChange={handleChange} error={errors.title} />
  //     <TextField label="Image URL" name="imageUrl" type="url" required placeholder="https://" hint="Link to a hosted image. Only the link is stored, not the file." value={values.imageUrl} onChange={handleChange} error={errors.imageUrl} />
  //     <TextArea label="Caption" name="caption" rows={3} hint="Optional." value={values.caption} onChange={handleChange} error={errors.caption} />
  //     <div className="flex flex-col-reverse gap-3 border-t border-sand-200 pt-5 sm:flex-row sm:justify-end">
  //       <Button variant="outline" onClick={onCancel} disabled={submitting}>Cancel</Button>
  //       <Button type="submit" loading={submitting}>{isEditing ? 'Save changes' : 'Add image'}</Button>
  //     </div>
  //   </form>
  // )
}

export default function GalleryFormModal({ open, image, onClose, onSaved }) {
  return (
    <Modal open={open} onClose={onClose} title={image ? 'Edit image' : 'Add an image'}>
      <GalleryForm image={image} onSaved={onSaved} onCancel={onClose} />
    </Modal>
  )
}
