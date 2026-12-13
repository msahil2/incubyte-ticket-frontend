import { useState, useCallback, type ChangeEvent } from "react";
import { z, type ZodObject } from "zod";

export const useForm = <T extends ZodObject>(
    zodSchema: T,
    initialValues: z.input<T>
) => {
    type FormData = z.input<T>;
    type Errors = Partial<Record<keyof FormData, string>>;

    const [form, setForm] = useState<FormData>(initialValues);
    const [error, setError] = useState<Errors>({});

    const setFormData = useCallback(
        (e: ChangeEvent<HTMLInputElement>) => {
            const { name, value } = e.target;

            setForm((prev) => ({
                ...prev,
                [name]: value,
            }));

            setError((prev) => ({
                ...prev,
                [name]: undefined,
            }));
        },
        []
    );

    const validateFormData = useCallback(
        (values: FormData = form): string | null => {
            const result = zodSchema.safeParse(values);

            if (result.success) {
                setError({});
                return null;
            }

            const errors: Errors = {};

            for (const issue of result.error.issues) {
                const field = issue.path[0] as keyof FormData;

                if (!errors[field]) {
                    errors[field] = issue.message;
                }
            }

            setError(errors);

            return result.error.issues[0]?.message ?? "Invalid form";
        },
        [form, zodSchema]
    );

    return {
        form,
        setForm,
        error,
        setFormData,
        validateFormData,
    } as const;
};