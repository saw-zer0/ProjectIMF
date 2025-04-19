"use client"

import { createContext, useContext, useState, useEffect } from "react"

// Create the context
const ModalContext = createContext(undefined)

// Create a provider component
export function ModalProvider({ children }) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Show modal when the app first loads
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsModalOpen(true)
    }, 500)

    return () => clearTimeout(timer)
  }, [])

  // Functions to control the modal
  const openModal = () => setIsModalOpen(true)
  const closeModal = () => setIsModalOpen(false)

  // Value to be provided to consumers
  const value = {
    isModalOpen,
    openModal,
    closeModal,
  }

  return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>
}

// Custom hook to use the modal context
export function useModal() {
  const context = useContext(ModalContext)

  if (context === undefined) {
    throw new Error("useModal must be used within a ModalProvider")
  }

  return context
}
