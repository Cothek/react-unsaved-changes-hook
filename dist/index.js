"use strict";
"use client";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.tsx
var index_exports = {};
__export(index_exports, {
  UnsavedChangesProvider: () => UnsavedChangesProvider,
  useUnsavedChanges: () => useUnsavedChanges
});
module.exports = __toCommonJS(index_exports);
var import_react = require("react");
var import_jsx_runtime = require("react/jsx-runtime");
var UnsavedChangesContext = (0, import_react.createContext)(void 0);
function useUnsavedChanges() {
  const context = (0, import_react.useContext)(UnsavedChangesContext);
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
  const [hasUnsavedChanges, _setHasUnsavedChanges] = (0, import_react.useState)(false);
  const [dialogState, setDialogState] = (0, import_react.useState)({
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
  const hasUnsavedChangesRef = (0, import_react.useRef)(hasUnsavedChanges);
  hasUnsavedChangesRef.current = hasUnsavedChanges;
  const dialogStateRef = (0, import_react.useRef)(dialogState);
  dialogStateRef.current = dialogState;
  const setHasUnsavedChanges = (0, import_react.useCallback)(
    (value2, debugSource = "unknown") => {
      _setHasUnsavedChanges(value2);
    },
    []
  );
  const memoizedPrompt = (0, import_react.useCallback)(
    (options) => {
      prompt(options);
    },
    [prompt]
  );
  (0, import_react.useEffect)(() => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UnsavedChangesContext.Provider, { value, children });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  UnsavedChangesProvider,
  useUnsavedChanges
});
//# sourceMappingURL=index.js.map