"use client";

import React, {
  createContext,
  useState,
  useContext,
  useCallback,
  useEffect,
  useRef,
} from "react";

interface UnsavedChangesContextType {
  hasUnsavedChanges: boolean;
  setHasUnsavedChanges: (value: boolean, debugSource?: string) => void;
  prompt: (options: PromptOptions) => void;
}

const UnsavedChangesContext = createContext<
  UnsavedChangesContextType | undefined
>(undefined);

export function useUnsavedChanges() {
  const context = useContext(UnsavedChangesContext);
  if (!context) {
    throw new Error(
      "useUnsavedChanges must be used within an UnsavedChangesProvider"
    );
  }
  return context;
}

type PromptReason = "navigation" | "mouseleave";
export interface PromptOptions {
  title?: string;
  description?: string;
  onConfirm: () => void;
  onCancel?: () => void;
  confirmText?: string;
  cancelText?: string;
  showConfirmButton?: boolean;
  reason?: PromptReason;
}

interface DialogState {
  isOpen: boolean;
  title: string;
  description: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmText: string;
  cancelText: string;
  showConfirmButton: boolean;
  reason?: PromptReason;
}

interface CoreUnsavedChangesProviderProps {
  children: React.ReactNode;
  prompt: (options: PromptOptions) => void; // Consumer provides the prompt UI
}

export function UnsavedChangesProvider({
  children,
  prompt,
}: CoreUnsavedChangesProviderProps) {
  const [hasUnsavedChanges, _setHasUnsavedChanges] = useState(false);
  const [dialogState, setDialogState] = useState<DialogState>({
    isOpen: false,
    title: "You have unsaved changes",
    description: "Are you sure you want to leave? Your changes will be lost.",
    onConfirm: () => {},
    onCancel: () => {},
    confirmText: "Leave",
    cancelText: "Stay",
    showConfirmButton: true,
    reason: undefined,
  });

  const hasUnsavedChangesRef = useRef(hasUnsavedChanges);
  hasUnsavedChangesRef.current = hasUnsavedChanges;

  const dialogStateRef = useRef(dialogState);
  dialogStateRef.current = dialogState;

  const setHasUnsavedChanges = useCallback(
    (value: boolean, debugSource: string = "unknown") => {
      _setHasUnsavedChanges(value);
    },
    []
  );

  const memoizedPrompt = useCallback(
    (options: PromptOptions) => {
      prompt(options);
    },
    [prompt]
  );

  useEffect(() => {
    const handlePopState = () => {
      if (hasUnsavedChangesRef.current) {
        setHasUnsavedChanges(false, "popstate cleanup");
      }
      // When using custom dialog, you'd close it here.
      // setDialogState(prev => ({ ...prev, isOpen: false, reason: undefined }));
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [setHasUnsavedChanges]);

  /*
  useEffect(() => {
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      if (hasUnsavedChangesRef.current) {
        event.preventDefault();
        event.returnValue = ''; // Standard for showing the browser's confirmation dialog
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);
  */

  // Note: The mouseleave/mouseenter logic is highly specific to a particular UI/UX and might not be suitable for a generic library.
  // For a reusable library, it's often better to let the consumer implement such specific interactions if needed.
  /*
  useEffect(() => {
    const handleMouseLeave = (event: MouseEvent) => {
      if (hasUnsavedChangesRef.current && !dialogStateRef.current.isOpen && !event.relatedTarget && !(event.target as any).closest('select')) {
         prompt({
             title: "Unsaved Changes",
             description: "Remember to save your changes before you leave!",
             onConfirm: () => {},
             showConfirmButton: false,
             cancelText: "OK",
             reason: 'mouseleave',
         });
      }
    };

    const handleMouseEnter = () => {
        if (dialogStateRef.current.isOpen && dialogStateRef.current.reason === 'mouseleave') {
            setDialogState(prev => ({ ...prev, isOpen: false, reason: undefined }));
        }
    };
    
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    document.documentElement.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [prompt]);
  */

  const value = {
    hasUnsavedChanges,
    setHasUnsavedChanges,
    prompt: memoizedPrompt,
  };

  return (
    <UnsavedChangesContext.Provider value={value}>
      {children}
      {/* 
        For a reusable library, you would typically NOT render UI components directly here.
        Instead, you might expose a render prop or expect the consumer to render their own dialog
        based on the `dialogState` if you choose to keep dialog state management within the library.
        
        Example of a render prop approach (more advanced):
        {renderDialog && renderDialog({ isOpen: dialogState.isOpen, title: dialogState.title, ... })}

        For now, we're relying on window.confirm(). If a custom dialog is desired, 
        the consumer would manage its visibility and content based on `hasUnsavedChanges` 
        and potentially other state provided by the hook, and then call `prompt` with custom callbacks.
      */}
    </UnsavedChangesContext.Provider>
  );
}
