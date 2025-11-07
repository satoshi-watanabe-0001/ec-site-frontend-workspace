/**
 * @fileoverview Authentication validation schemas using Zod
 * @module lib/schemas/auth.schema
 */

import { z } from 'zod';

/**
 * Password validation regex pattern
 * Must contain at least one uppercase letter, one lowercase letter, one number, and one special character
 */
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

/**
 * Name validation regex pattern
 * Must contain only letters and spaces
 */
const NAME_REGEX = /^[a-zA-Z\s]+$/;

/**
 * Login request validation schema
 */
export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Email must be valid')
    .max(100, 'Email must not exceed 100 characters'),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(8, 'Password must be at least 8 characters')
    .max(100, 'Password must not exceed 100 characters'),
});

/**
 * Registration request validation schema
 * Matches backend CreateUserRequest validation requirements
 */
export const registerSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Email must be valid')
    .max(100, 'Email must not exceed 100 characters'),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(8, 'Password must be between 8 and 100 characters')
    .max(100, 'Password must be between 8 and 100 characters')
    .regex(
      PASSWORD_REGEX,
      'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'
    ),
  firstName: z
    .string()
    .min(1, 'First name is required')
    .max(50, 'First name must be between 1 and 50 characters')
    .regex(NAME_REGEX, 'First name must contain only letters and spaces'),
  lastName: z
    .string()
    .min(1, 'Last name is required')
    .max(50, 'Last name must be between 1 and 50 characters')
    .regex(NAME_REGEX, 'Last name must contain only letters and spaces'),
});

/**
 * Combined authentication schema that switches based on mode
 */
export const authSchema = z.discriminatedUnion('mode', [
  z.object({
    mode: z.literal('login'),
    email: loginSchema.shape.email,
    password: loginSchema.shape.password,
  }),
  z.object({
    mode: z.literal('register'),
    email: registerSchema.shape.email,
    password: registerSchema.shape.password,
    firstName: registerSchema.shape.firstName,
    lastName: registerSchema.shape.lastName,
  }),
]);

/**
 * Type definitions derived from schemas
 */
export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type AuthFormData = z.infer<typeof authSchema>;
