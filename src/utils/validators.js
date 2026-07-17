// Simple form validators

export function isRequired(value) {
  return value !== undefined && value !== null && String(value).trim() !== '';
}

export function isValidPhone(value) {
  // Accepts formats like 0314-0339545 or 03140339545
  return /^0\d{3}-?\d{7}$/.test(value.trim());
}

export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function isFutureDate(dateStr) {
  if (!dateStr) return false;
  const selected = new Date(dateStr);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return selected >= today;
}

export function validateReservation(form) {
  const errors = {};
  if (!isRequired(form.name)) errors.name = 'Name is required';
  if (!isRequired(form.phone)) errors.phone = 'Phone number is required';
  else if (!isValidPhone(form.phone)) errors.phone = 'Enter a valid phone number (e.g. 0314-0339545)';
  if (form.email && !isValidEmail(form.email)) errors.email = 'Enter a valid email address';
  if (!isRequired(form.guests)) errors.guests = 'Number of guests is required';
  if (!isRequired(form.date)) errors.date = 'Date is required';
  else if (!isFutureDate(form.date)) errors.date = 'Please choose today or a future date';
  if (!isRequired(form.time)) errors.time = 'Time slot is required';
  return errors;
}

export function validateContact(form) {
  const errors = {};
  if (!isRequired(form.name)) errors.name = 'Name is required';
  if (!isRequired(form.email)) errors.email = 'Email is required';
  else if (!isValidEmail(form.email)) errors.email = 'Enter a valid email address';
  if (!isRequired(form.subject)) errors.subject = 'Subject is required';
  if (!isRequired(form.message)) errors.message = 'Message is required';
  return errors;
}
