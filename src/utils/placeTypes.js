export const PLACE_TYPES = [
  { value: 'GHAT', label: 'Ghat', plural: 'Ghats' },
  { value: 'TEMPLE', label: 'Temple', plural: 'Temples' },
]

export function placeTypeLabel(type) {
  return PLACE_TYPES.find((item) => item.value === type)?.label ?? 'Place'
}
