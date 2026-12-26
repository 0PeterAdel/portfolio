export function validContact(data) {
  if (!data || data.website) return false
  const { name, email, message } = data
  if ([name, email, message].some((s) => typeof s !== 'string' || !s.trim()))
    return false
  return (
    name.length <= 90 &&
    !/[\r\n]/.test(name) &&
    email.length <= 254 &&
    /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) &&
    message.length <= 2500
  )
}
