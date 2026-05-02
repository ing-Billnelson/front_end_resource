import { useState, useCallback } from "react";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";

export const useConfirm = () => {
  const [promise, setPromise] = useState<{ resolve: (value: boolean) => void } | null>(null);
  const [options, setOptions] = useState<{ title: string; description: string }>({
    title: "Confirmation",
    description: "Êtes-vous sûr de vouloir continuer ?",
  });

  const confirm = useCallback((description: string, title = "Confirmation") => {
    return new Promise<boolean>((resolve) => {
      setOptions({ title, description });
      setPromise({ resolve });
    });
  }, []);

  const handleClose = useCallback(() => {
    setPromise(null);
  }, []);

  const handleConfirm = useCallback(() => {
    promise?.resolve(true);
    handleClose();
  }, [promise, handleClose]);

  const handleCancel = useCallback(() => {
    promise?.resolve(false);
    handleClose();
  }, [promise, handleClose]);

  const ConfirmDialogComponent = useCallback(() => (
    <ConfirmationDialog
      isOpen={promise !== null}
      onClose={handleCancel}
      onConfirm={handleConfirm}
      title={options.title}
      description={options.description}
    />
  ), [promise, options, handleCancel, handleConfirm]);

  return { ConfirmDialog: ConfirmDialogComponent, confirm };
};
