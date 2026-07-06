/**
 * Formats a YYYY-MM string or Date object to "Month Year" (e.g., "Jan 2024")
 * @param {string|Date} dateVal - Date to format
 * @returns {string} Formatted date string
 */
export function formatDate(dateVal) {
  if (!dateVal) return '';
  if (dateVal.toLowerCase() === 'present') return 'Present';
  
  try {
    const date = new Date(dateVal);
    if (isNaN(date.getTime())) return dateVal;
    
    return date.toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric'
    });
  } catch (error) {
    return dateVal;
  }
}
