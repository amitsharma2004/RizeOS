import Joi from 'joi';

export const createOrganizationSchema = Joi.object({
  name: Joi.string().trim().required().messages({
    'string.empty': 'Organization name is required',
    'any.required': 'Organization name is required',
  }),
  email: Joi.string().email().lowercase().trim().required().messages({
    'string.email': 'Please provide a valid email address',
    'string.empty': 'Email is required',
    'any.required': 'Email is required',
  }),
  phone: Joi.string().trim().optional(),
  address: Joi.string().trim().optional(),
  industry: Joi.string().trim().optional(),
  website: Joi.string().uri().trim().optional().messages({
    'string.uri': 'Please provide a valid website URL',
  }),
});

export const updateOrganizationSchema = Joi.object({
  name: Joi.string().trim().optional(),
  email: Joi.string().email().lowercase().trim().optional(),
  phone: Joi.string().trim().optional(),
  address: Joi.string().trim().optional(),
  industry: Joi.string().trim().optional(),
  website: Joi.string().uri().trim().optional(),
}).min(1);
