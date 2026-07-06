/**
 * Simple email validation regex
 */
export function isValidEmail(email) {
  const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return re.test(String(email).toLowerCase());
}

/**
 * Validates the contact form fields
 * @param {object} data - Form data
 * @returns {object} { isValid, errors }
 */
export function validateContactForm(data) {
  const errors = {};
  
  if (!data.name || data.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }
  
  if (!data.email || !isValidEmail(data.email)) {
    errors.email = 'Please provide a valid email address.';
  }
  
  if (!data.subject || data.subject.trim().length < 4) {
    errors.subject = 'Subject must be at least 4 characters.';
  }
  
  if (!data.message || data.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}
