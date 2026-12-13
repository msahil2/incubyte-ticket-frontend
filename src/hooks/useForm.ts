import { useState, useCallback, ChangeEvent } from "react";
import { z, ZodObject } from "zod";

export const useForm = <T extends ZodObject>(zodSchema: T, initialValues: Partial<z.input<T>>) => {
    type FormData = z.input<T>;
    type Errors = Partial<Record<keyof FormData, string>>;

    const [form, setForm] = useState<FormData>(Object.create(null));
    const [error, setError] = useState<Errors>(Object.create(null));

    const setFormData = useCallback((e: ChangeEvent<HTMLInputElement>) => {
        setForm((prevFormData) => ({
            ...prevFormData,
            [e.target.name]: e.target.value,
        }));
    }, []);

    const validateFormData = useCallback(() => {
        try {
            zodSchema.parse(form);
        } catch (error) {
            if (error instanceof z.ZodError) {
                for (let zodError of error.issues) {
                    setError((prevError) => ({
                        ...prevError,
                        [zodError.path[0]]: zodError.message,
                    }));
                }
            }
        }
    }, [])

    return {form, setForm, error, setFormData, validateFormData} as const;
}