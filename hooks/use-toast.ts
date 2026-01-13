import { toast } from 'sonner'

export function useToast() {
  return {
    toast: ({
      title,
      description,
      variant = 'default',
      action,
    }: {
      title: string
      description?: string
      variant?: 'default' | 'destructive'
      action?: {
        label: string
        onClick: () => void
      }
    }) => {
      if (variant === 'destructive') {
        return toast.error(title, { description })
      }
      return toast(title, { description, action })
    },
  }
}