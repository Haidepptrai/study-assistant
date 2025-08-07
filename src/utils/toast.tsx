import { Info } from 'lucide-react';
import toast from 'react-hot-toast';

export const showSuccess = (message: string) =>
  toast.success(message, {
    duration: 4000,
  });

export const showError = (message: string) =>
  toast.error(message, {
    duration: 4000,
  });

export const showInfo = (message: string) =>
  toast(message, {
    icon: <Info size={20} />,
    duration: 4000,
    position: 'top-right',
  });
