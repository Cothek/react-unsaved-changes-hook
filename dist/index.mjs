"use client";

// src/index.tsx
import {
  createContext,
  useState,
  useContext,
  useCallback,
  useEffect,
  useRef
} from "react";
import { jsx } from "react/jsx-runtime";
var UnsavedChangesContext = createContext(void 0);
function useUnsavedChanges() {
  const context = useContext(UnsavedChangesContext);
  if (!context) {
    throw new Error(
      "useUnsavedChanges must be used within an UnsavedChangesProvider"
    );
  }
  return context;
}
function UnsavedChangesProvider({
  children,
  prompt
}) {
  const [hasUnsavedChanges, _setHasUnsavedChanges] = useState(false);
  const [dialogState, setDialogState] = useState({
    isOpen: false,
    title: "You have unsaved changes",
    description: "Are you sure you want to leave? Your changes will be lost.",
    onConfirm: () => {
    },
    onCancel: () => {
    },
    confirmText: "Leave",
    cancelText: "Stay",
    showConfirmButton: true,
    reason: void 0
  });
  const hasUnsavedChangesRef = useRef(hasUnsavedChanges);
  hasUnsavedChangesRef.current = hasUnsavedChanges;
  const dialogStateRef = useRef(dialogState);
  dialogStateRef.current = dialogState;
  const setHasUnsavedChanges = useCallback(
    (value2, debugSource = "unknown") => {
      _setHasUnsavedChanges(value2);
    },
    []
  );
  const memoizedPrompt = useCallback(
    (options) => {
      prompt(options);
    },
    [prompt]
  );
  useEffect(() => {
    const handlePopState = () => {
      if (hasUnsavedChangesRef.current) {
        setHasUnsavedChanges(false, "popstate cleanup");
      }
    };
    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [setHasUnsavedChanges]);
  const value = {
    hasUnsavedChanges,
    setHasUnsavedChanges,
    prompt: memoizedPrompt
  };
  return /* @__PURE__ */ jsx(UnsavedChangesContext.Provider, { value, children });
}
export {
  UnsavedChangesProvider,
  useUnsavedChanges
};
//# sourceMappingURL=index.mjs.map