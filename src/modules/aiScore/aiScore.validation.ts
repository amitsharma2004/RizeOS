import Joi from 'joi';

export const createAIScoreSchema = Joi.object({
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
  scoreType: Joi.string()
    .valid('productivity', 'quality', 'collaboration', 'efficiency', 'overall')
    .required()
    .messages({
      'any.only': 'Invalid score type',
      'any.required': 'Score type is required',
    }),
  score: Joi.number().min(0).required().messages({
    'number.min': 'Score must be a positive number',
    'any.required': 'Score is required',
  }),
  maxScore: Joi.number().min(0).optional(),
  metrics: Joi.object({
    tasksCompleted: Joi.number().min(0).optional(),
    averageCompletionTime: Joi.number().min(0).optional(),
    onTimeDelivery: Joi.number().min(0).max(100).optional(),
    qualityRating: Joi.number().min(0).max(100).optional(),
    collaborationScore: Joi.number().min(0).max(100).optional(),
  }).optional(),
  period: Joi.object({
    startDate: Joi.date().required().messages({
      'date.base': 'Please provide a valid start date',
      'any.required': 'Start date is required',
    }),
    endDate: Joi.date().greater(Joi.ref('startDate')).required().messages({
      'date.base': 'Please provide a valid end date',
      'date.greater': 'End date must be after start date',
      'any.required': 'End date is required',
    }),
  }).required(),
  calculatedAt: Joi.date().optional(),
});

export const updateAIScoreSchema = Joi.object({
  score: Joi.number().min(0).optional(),
  maxScore: Joi.number().min(0).optional(),
  metrics: Joi.object({
    tasksCompleted: Joi.number().min(0).optional(),
    averageCompletionTime: Joi.number().min(0).optional(),
    onTimeDelivery: Joi.number().min(0).max(100).optional(),
    qualityRating: Joi.number().min(0).max(100).optional(),
    collaborationScore: Joi.number().min(0).max(100).optional(),
  }).optional(),
}).min(1);
