const VALID_SEVERITIES = ['SEV1', 'SEV2', 'SEV3', 'SEV4'];
const VALID_STATUSES = ['OPEN', 'MITIGATED', 'RESOLVED'];

export const validateIncident = (data, isUpdate = false) => {
  const errors = [];

  if (!isUpdate || data.title !== undefined) {
    if (!data.title || typeof data.title !== 'string' || data.title.trim().length === 0) {
      errors.push('Title is required');
    }
  }

  if (!isUpdate || data.service !== undefined) {
    if (!data.service || typeof data.service !== 'string' || data.service.trim().length === 0) {
      errors.push('Service is required');
    }
  }

  if (!isUpdate || data.severity !== undefined) {
    if (!data.severity || !VALID_SEVERITIES.includes(data.severity)) {
      errors.push('Severity must be one of: SEV1, SEV2, SEV3, SEV4');
    }
  }

  if (!isUpdate || data.status !== undefined) {
    if (!data.status || !VALID_STATUSES.includes(data.status)) {
      errors.push('Status must be one of: OPEN, MITIGATED, RESOLVED');
    }
  }

  return errors;
};
