import Joi from 'joi';

export const createTaskSchema = Joi.object({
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
  title: Joi.string().trim().required().messages({
    'string.empty': 'Task title is required',
    'any.required': 'Task title is required',
  }),
  description: Joi.string().trim().optional(),
  priority: Joi.string().valid('low', 'medium', 'high', 'urgent').optional(),
  status: Joi.string().valid('pending', 'in-progress', 'completed', 'cancelled').optional(),
  dueDate: Joi.date().optional(),
  completedAt: Joi.date().optional(),
  estimatedHours: Joi.number().min(0).optional(),
  actualHours: Joi.number().min(0).optional(),
});

export const updateTaskSchema = Joi.object({
  title: Joi.string().trim().optional(),
  description: Joi.string().trim().optional(),
  priority: Joi.string().valid('low', 'medium', 'high', 'urgent').optional(),
  status: Joi.string().valid('pending', 'in-progress', 'completed', 'cancelled').optional(),
  dueDate: Joi.date().optional(),
  completedAt: Joi.date().optional(),
  estimatedHours: Joi.number().min(0).optional(),
  actualHours: Joi.number().min(0).optional(),
}).min(1);
