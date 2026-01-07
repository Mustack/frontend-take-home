'use client';

import { Dialog, Button, Flex } from '@/theme';
import type { User } from '@/types';

type DeleteUserDialogProps = {
  open: boolean;
  user: User | null;
  onOpenChange: (open: boolean) => void;
};

export function DeleteUserDialog({
  open,
  user,
  onOpenChange,
}: DeleteUserDialogProps) {
  const userFullName = user ? `${user.first} ${user.last}` : 'this user';

  const handleCancel = () => {
    onOpenChange(false);
  };

  const handleConfirm = () => {
    // TODO: Implement user deletion
    onOpenChange(false);
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Content maxWidth="488px">
        <Dialog.Title size="5" weight="medium">
          Delete user
        </Dialog.Title>
        <Dialog.Description size="2">
          Are you sure? The user <strong>{userFullName}</strong> will be
          permanently deleted.
        </Dialog.Description>

        <Flex gap="3" justify="end" mt="5">
          <Button
            type="button"
            variant="outline"
            color="gray"
            onClick={handleCancel}
          >
            Cancel
          </Button>
          <Button color="red" variant="surface" onClick={handleConfirm}>
            Delete user
          </Button>
        </Flex>
      </Dialog.Content>
    </Dialog.Root>
  );
}
