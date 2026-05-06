// src/hooks/useToast.js
// Custom hook — manages toast notification state

import { useState } from "react";

export function useToast() {
  const [toast, setToast] = useState(null);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 2200);
  };

  return { toast, showToast };
}
