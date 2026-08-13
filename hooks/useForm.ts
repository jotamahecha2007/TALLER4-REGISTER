import { useState, useEffect } from 'react';

export type FormErrors<T> = Partial<Record<keyof T, string>>;

export interface UseFormReturn<T> {
  values: T;
  errors: FormErrors<T>;
  handleChange: (field: keyof T, value: string) => void;
  isValid: boolean;
  resetForm: () => void;
}

export function useForm<T extends Record<string, string>>(
  initialValues: T,
  validate: (values: T) => FormErrors<T>
): UseFormReturn<T> {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<FormErrors<T>>({});
  const [isValid, setIsValid] = useState<boolean>(false);

  const handleChange = (field: keyof T, value: string) => {
    setValues((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const resetForm = () => {
    setValues(initialValues);
  };

  useEffect(() => {
    const newErrors = validate(values);
    setErrors(newErrors);
    setIsValid(Object.keys(newErrors).length === 0);
  }, [values]);

  return { values, errors, handleChange, isValid, resetForm };
}