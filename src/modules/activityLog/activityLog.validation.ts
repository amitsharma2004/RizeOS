import Joi from 'joi';

export const createActivityLogSchema = Joi.object({
  organizationId: Joi.string().hex().length(24).required().messages({
    'string.hex': 'Invalid organization ID format',
    'string.length': 'Invalid organization ID format',
    'any.required': 'Organization ID is required',
  }),
  employeeId: Joi.string().hex().length(24).required().messages({
    'string.hex': 'Invalid employee ID format',
    'string.length': 'Invalid employee ID format',
    'any.required': 'Employee ID is required',
  }),
  activityType: Joi.string()
    .valid('login', 'logout', 'task_created', 'task_updated', 'task_completed', 'file_upload', 'file_download', 'other')
    .required()
    .messages({
      'any.only': 'Invalid activity type',
      'any.required': 'Activity type is required',
    }),
  description: Joi.string().trim().required().messages({
    'string.empty': 'Description is required',
    'any.required': 'Description is required',
  }),
  metadata: Joi.object().optional(),
  ipAddress: Joi.string().ip().optional().messages({
    'string.ip': 'Please provide a valid IP address',
  }),
  userAgent: Joi.string().trim().optional(),
});
