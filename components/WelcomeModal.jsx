"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { useModal } from "@/app/context/context"

export function WelcomeModal() {
  const { isModalOpen, closeModal } = useModal()

  return (
    <Dialog open={isModalOpen} onOpenChange={closeModal}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Welcome to our site!</DialogTitle>
          <DialogDescription>Thank you for visiting. We're excited to have you here.</DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <p>Breast milk is the gold standard and the best for your baby. We strongly support breastfeeding</p>
        </div>
        <DialogFooter>
          <Button onClick={closeModal}>Get Started</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}