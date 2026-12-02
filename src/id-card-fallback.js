export function selectIdCard({ isTermed, primaryAvailable, primaryImage, fallbackAvailable, fallbackInfo }) {
  if (typeof isTermed !== 'boolean') throw new TypeError('isTermed must be a boolean');
  if (isTermed) return { type: 'existing-termed-experience' };

  if (typeof primaryAvailable !== 'boolean' || typeof fallbackAvailable !== 'boolean') {
    throw new TypeError('Availability flags must be booleans');
  }
  if (primaryAvailable) {
    if (primaryImage == null) throw new TypeError('An available primary ID card requires an image');
    return { type: 'primary', value: primaryImage };
  }
  if (fallbackAvailable) {
    if (fallbackInfo == null) throw new TypeError('An available fallback ID card requires information');
    return { type: 'fallback', value: fallbackInfo };
  }
  return { type: 'existing-empty-state' };
}
