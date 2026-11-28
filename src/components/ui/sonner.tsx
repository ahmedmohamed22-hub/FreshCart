"use client"

import { Toaster as Sonner, type ToasterProps } from "sonner"
import { CircleCheckIcon, InfoIcon, TriangleAlertIcon, OctagonXIcon, Loader2Icon } from "lucide-react"

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      {...props}
      theme="dark"
      position="top-center"
      className="toaster group"
      icons={{
        success: (
          <CircleCheckIcon className="size-4" />
        ),
        info: (
          <InfoIcon className="size-4" />
        ),
        warning: (
          <TriangleAlertIcon className="size-4" />
        ),
        error: (
          <OctagonXIcon className="size-4" />
        ),
        loading: (
          <Loader2Icon className="size-4 animate-spin" />
        ),
      }}
      style={
        {
          "--normal-bg": "#111827",
          "--normal-text": "#ffffff",
          "--normal-border": "#111827",
          "--border-radius": "0.75rem",
        } as React.CSSProperties
      }
      toastOptions={{
        style: {
          background: '#111827',
          color: '#ffffff',
          border: '1px solid #111827',
          borderRadius: '12px',
        },
        classNames: {
          toast: 'cn-toast',
          title: 'text-white',
          description: 'text-white/80',
          actionButton: 'bg-white text-gray-900',
          cancelButton: 'bg-white/15 text-white',
        },
      }}
    />
  )
}

export { Toaster }
