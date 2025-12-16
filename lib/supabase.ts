// lib/supabase.ts
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Define validation rule types
interface ValidationRule {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: string;
  min?: number;
  max?: number;
  fileTypes?: string[];
  maxFileSize?: number;
}

// Define form data value types
type FormDataValue = string | number | boolean | string[] | File | null | undefined;

// Define file upload types
interface FileUpload {
  name: string;
  size: number;
  type: string;
  data: string | Buffer;
  lastModified?: number;
}

// Types
export interface FormConfig {
  id: string;
  form_name: string;
  title: Record<string, string>;
  subtitle: Record<string, string>;
  submit_button_text: Record<string, string>;
  success_message: Record<string, string>;
  privacy_notice?: Record<string, string>;
  terms_and_conditions?: Record<string, string>;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface FormField {
  id: string;
  form_config_id: string;
  field_key: string;
  field_type: 'text' | 'email' | 'tel' | 'select' | 'multiselect' | 'textarea' | 'file' | 'checkbox' | 'date';
  label: Record<string, string>;
  placeholder?: Record<string, string>;
  is_required: boolean;
  validation_rules?: ValidationRule;
  options?: Record<string, string[]>;
  sort_order: number;
  grid_columns: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface FormSubmission {
  id?: string;
  form_config_id: string;
  form_data: Record<string, FormDataValue>;
  files?: Record<string, FileUpload> | FileUpload[] | null;
  ip_address?: string;
  user_agent?: string;
  status?: 'pending' | 'reviewed' | 'accepted' | 'rejected';
  notes?: string;
  created_at?: string;
  updated_at?: string;
}

// Enhanced submit form result interface
export interface SubmitFormResult {
  success: boolean;
  error?: string;
  submissionId?: string;
  formTitle?: string;
  emailSent?: boolean;
  emailError?: string;
  emailErrors?: string[];
}

// Upload file result interface
export interface UploadFileResult {
  success: boolean;
  url?: string;
  error?: string;
}

// Form verilerini çekme fonksiyonları
export const getFormConfig = async (formName: string): Promise<FormConfig | null> => {
  try {
    const { data, error } = await supabase
      .from('unilab_vision_form_configs')
      .select('*')
      .eq('form_name', formName)
      .eq('is_active', true)
      .maybeSingle();

    if (error) {
      console.error('Error fetching form config:', {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code,
      });
      return null;
    }

    if (!data) {
      console.warn(`No active form config found for formName: ${formName}`);
      return null;
    }

    return data;
  } catch (error) {
    console.error('Unexpected error in getFormConfig:', error);
    return null;
  }
};

export const getFormFields = async (formConfigId: string): Promise<FormField[]> => {
  try {
    const { data, error } = await supabase
      .from('unilab_vision_form_fields')
      .select('*')
      .eq('form_config_id', formConfigId)
      .eq('is_active', true)
      .order('sort_order');

    if (error) {
      console.error('Error fetching form fields:', error);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error('Error in getFormFields:', error);
    return [];
  }
};

export const submitForm = async (submission: FormSubmission): Promise<SubmitFormResult> => {
  try {
    // Prepare the submission data
    const submissionData = {
      form_config_id: submission.form_config_id,
      form_data: submission.form_data,
      files: submission.files,
      ip_address: submission.ip_address,
      user_agent: submission.user_agent,
      status: submission.status || 'pending',
      notes: submission.notes,
    };

    const { data, error } = await supabase
      .from('unilab_vision_apply')
      .insert([submissionData])
      .select()
      .single();

    if (error) {
      console.error('Error submitting form:', error);
      return { success: false, error: error.message };
    }

    // Generate submission ID if not returned
    const submissionId = data?.id || `SUB-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    return { 
      success: true, 
      submissionId,
      formTitle: 'Başvuru Formu' // Default title, can be enhanced later
    };
  } catch (error) {
    console.error('Error in submitForm:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error' 
    };
  }
};

export const uploadFile = async (file: File, fileName: string): Promise<UploadFileResult> => {
  try {
    // Validate file before upload
    if (!file) {
      return { success: false, error: 'No file provided' };
    }

    if (file.size > 5 * 1024 * 1024) { // 5MB limit
      return { success: false, error: 'File size exceeds 5MB limit' };
    }

    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'image/jpeg',
      'image/png',
      'image/gif'
    ];

    if (!allowedTypes.includes(file.type)) {
      return { 
        success: false, 
        error: 'File type not allowed. Please upload PDF, DOC, DOCX, or image files.' 
      };
    }

    const { data, error } = await supabase.storage
      .from('unilab-vision-uploads')
      .upload(fileName, file);

    if (error) {
      console.error('Error uploading file:', error);
      return { success: false, error: error.message };
    }

    const { data: { publicUrl } } = supabase.storage
      .from('unilab-vision-uploads')
      .getPublicUrl(data.path);

    return { success: true, url: publicUrl };
  } catch (error) {
    console.error('Error in uploadFile:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error' 
    };
  }
};

// Helper function to validate form data
export const validateFormData = (formData: Record<string, FormDataValue>, fields: FormField[]): Record<string, string> => {
  const errors: Record<string, string> = {};

  fields.forEach(field => {
    const value = formData[field.field_key];

    // Required field validation
    if (field.is_required) {
      if (field.field_type === 'checkbox') {
        if (!value) {
          errors[field.field_key] = 'This field is required';
        }
      } else if (field.field_type === 'multiselect') {
        if (!Array.isArray(value) || value.length === 0) {
          errors[field.field_key] = 'At least one option must be selected';
        }
      } else if (!value || (typeof value === 'string' && !value.trim())) {
        errors[field.field_key] = 'This field is required';
      }
    }

    // Additional validation based on field type and validation rules
    if (value && field.validation_rules) {
      const rules = field.validation_rules;

      if (typeof value === 'string') {
        if (rules.minLength && value.length < rules.minLength) {
          errors[field.field_key] = `Minimum length is ${rules.minLength} characters`;
        }

        if (rules.maxLength && value.length > rules.maxLength) {
          errors[field.field_key] = `Maximum length is ${rules.maxLength} characters`;
        }

        if (rules.pattern) {
          const regex = new RegExp(rules.pattern);
          if (!regex.test(value)) {
            errors[field.field_key] = 'Invalid format';
          }
        }
      }

      if (typeof value === 'number') {
        if (rules.min !== undefined && value < rules.min) {
          errors[field.field_key] = `Minimum value is ${rules.min}`;
        }

        if (rules.max !== undefined && value > rules.max) {
          errors[field.field_key] = `Maximum value is ${rules.max}`;
        }
      }

      // Validation for multiselect arrays
      if (Array.isArray(value) && field.field_type === 'multiselect') {
        if (rules.minLength && value.length < rules.minLength) {
          errors[field.field_key] = `Select at least ${rules.minLength} options`;
        }

        if (rules.maxLength && value.length > rules.maxLength) {
          errors[field.field_key] = `Select at most ${rules.maxLength} options`;
        }
      }
    }
  });

  return errors;
};

// Helper function to sanitize form data
export const sanitizeFormData = (formData: Record<string, FormDataValue>): Record<string, FormDataValue> => {
  const sanitized: Record<string, FormDataValue> = {};

  Object.keys(formData).forEach(key => {
    const value = formData[key];
    
    if (typeof value === 'string') {
      // Basic sanitization - trim whitespace and remove potentially harmful characters
      sanitized[key] = value.trim().replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
    } else if (Array.isArray(value)) {
      // Sanitize array values (for multiselect)
      sanitized[key] = value.map(item => 
        typeof item === 'string' 
          ? item.trim().replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
          : item
      );
    } else {
      sanitized[key] = value;
    }
  });

  return sanitized;
};