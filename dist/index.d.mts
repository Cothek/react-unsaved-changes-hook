import * as react_jsx_runtime from 'react/jsx-runtime';
import React from 'react';

interface UnsavedChangesContextType {
    hasUnsavedChanges: boolean;
    setHasUnsavedChanges: (value: boolean, debugSource?: string) => void;
    prompt: (options: PromptOptions) => void;
}
declare function useUnsavedChanges(): UnsavedChangesContextType;
type PromptReason = "navigation" | "mouseleave";
interface PromptOptions {
    title?: string;
    description?: string;
    onConfirm: () => void;
    onCancel?: () => void;
    confirmText?: string;
    cancelText?: string;
    showConfirmButton?: boolean;
    reason?: PromptReason;
}
interface CoreUnsavedChangesProviderProps {
    children: React.ReactNode;
    prompt: (options: PromptOptions) => void;
}
declare function UnsavedChangesProvider({ children, prompt, }: CoreUnsavedChangesProviderProps): react_jsx_runtime.JSX.Element;

export { type PromptOptions, UnsavedChangesProvider, useUnsavedChanges };
