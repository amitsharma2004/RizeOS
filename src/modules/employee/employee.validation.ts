import Joi from 'joi';

export const createEmployeeSchema = Joi.object({
  organizationId: Joi.string().hex().length(24).required().messages({
    'string.hex': 'Invalid organization ID format',
    'string.length': 'Invalid organization ID format',
    'any.required': 'Organization ID is required',
  }),
  firstName: Joi.string().trim().required().messages({
    'string.empty': 'First name is required',
    'any.required': 'First name is required',
  }),
  lastName: Joi.string().trim().required().messages({
    'string.empty': 'Last name is required',
    'any.required': 'Last name is required',
  }),
  email: Joi.string().email().lowercase().trim().required().messages({
    'string.email': 'Please provide a valid email address',
    'string.empty': 'Email is required',
    'any.required': 'Email is required',
  }),
  phone: Joi.string().trim().optional(),
  position: Joi.string().trim().required().messages({
    'string.empty': 'Position is required',
    'any.required': 'Position is required',
  }),
  department: Joi.string().trim().optional(),
  role: Joi.string().valid('admin', 'manager', 'employee').optional(),
  status: Joi.string().valid('active', 'inactive', 'suspended').optional(),
  hireDate: Joi.date().required().messages({
    'date.base': 'Please provide a valid hire date',
    'any.required': 'Hire date is required',
  }),
});

export const updateEmployeeSchema = Joi.object({
  firstName: Joi.string().trim().optional(),
  lastName: Joi.string().trim().optional(),
  email: Joi.string().email().lowercase().trim().optional(),
  phone: Joi.string().trim().optional(),
  position: Joi.string().trim().optional(),
  department: Joi.string().trim().optional(),
  role: Joi.string().valid('admin', 'manager', 'employee').optional(),
  status: Joi.string().valid('active', 'inactive', 'suspended').optional(),
  hireDate: Joi.date().optional(),
}).min(1);
