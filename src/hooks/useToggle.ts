"use client";
import { useState, useCallback } from "react";

export const useToggle = (initialstate: boolean = false) => {
    const [state, setState] = useState<boolean>(initialstate);
    const toggle = useCallback(() => setState(!state), [state]);
    return [state, toggle, setState] as const;
}