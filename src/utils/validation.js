// Input validation utilities
export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return '';
  
  // Remove potentially dangerous characters
  return input
    .replace(/[<>]/g, '') // Remove < and >
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+=/gi, '') // Remove event handlers
    .trim();
};

export const validateSearchTerm = (term) => {
  if (!term || typeof term !== 'string') return false;
  
  const sanitized = sanitizeInput(term);
  
  // Check length
  if (sanitized.length < 1 || sanitized.length > 100) return false;
  
  // Check for only whitespace
  if (!sanitized.trim()) return false;
  
  return true;
};

export const formatSearchTerm = (term) => {
  if (!validateSearchTerm(term)) return '';
  return sanitizeInput(term);
};
