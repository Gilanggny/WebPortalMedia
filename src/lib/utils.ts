/**
 * Utility functions for the application
 */

/**
 * Format date to Indonesian locale
 * @param dateString - Date string to format
 * @param options - Intl.DateTimeFormatOptions for customization
 * @returns Formatted date string
 */
export function formatDate(
  dateString: string, 
  options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }
): string {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', options);
  } catch (error) {
    console.error('Error formatting date:', error);
    return 'Tanggal tidak valid';
  }
}

/**
 * Format date for display in article cards (shorter format)
 * @param dateString - Date string to format
 * @returns Formatted date string
 */
export function formatDateShort(dateString: string): string {
  return formatDate(dateString, {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

/**
 * Format date for display in admin tables
 * @param dateString - Date string to format
 * @returns Formatted date string
 */
export function formatDateAdmin(dateString: string): string {
  return formatDate(dateString, {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
}

/**
 * Get relative time (e.g., "2 hari yang lalu")
 * @param dateString - Date string to format
 * @returns Relative time string
 */
export function getRelativeTime(dateString: string): string {
  try {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    
    if (diffInDays === 0) {
      return 'Hari ini';
    } else if (diffInDays === 1) {
      return 'Kemarin';
    } else if (diffInDays < 7) {
      return `${diffInDays} hari yang lalu`;
    } else if (diffInDays < 30) {
      const weeks = Math.floor(diffInDays / 7);
      return `${weeks} minggu yang lalu`;
    } else if (diffInDays < 365) {
      const months = Math.floor(diffInDays / 30);
      return `${months} bulan yang lalu`;
    } else {
      const years = Math.floor(diffInDays / 365);
      return `${years} tahun yang lalu`;
    }
  } catch (error) {
    console.error('Error calculating relative time:', error);
    return 'Tanggal tidak valid';
  }
}

/**
 * Validate if date string is valid
 * @param dateString - Date string to validate
 * @returns Boolean indicating if date is valid
 */
export function isValidDate(dateString: string): boolean {
  try {
    const date = new Date(dateString);
    return !isNaN(date.getTime());
  } catch {
    return false;
  }
}
