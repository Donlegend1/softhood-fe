"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

type MessageType = "success" | "error";

interface FlashMessageContextType {
  showMessage: (message: string, type?: MessageType) => void;
}

const FlashMessageContext = createContext<FlashMessageContextType | undefined>(
  undefined,
);

export const FlashMessageProvider = ({ children }: { children: ReactNode }) => {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState("");
  const [type, setType] = useState<MessageType>("success");

  const showMessage = (msg: string, msgType: MessageType = "success") => {
    setMessage(msg);
    setType(msgType);
    setVisible(true);

    setTimeout(() => {
      setVisible(false);
    }, 3000);
  };

  return (
    <FlashMessageContext.Provider value={{ showMessage }}>
      {children}

      {/* Toast */}
      <div
        className={`fixed top-6 right-6 z-50 transition-all duration-300 ${
          visible
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div
          className={`px-6 py-3 rounded-lg shadow-lg text-white font-medium ${
            type === "success" ? "bg-green-600" : "bg-red-600"
          }`}
        >
          {message}
        </div>
      </div>
    </FlashMessageContext.Provider>
  );
};

export const useFlashMessage = () => {
  const context = useContext(FlashMessageContext);
  if (!context) {
    throw new Error("useFlashMessage must be used within FlashMessageProvider");
  }
  return context;
};
