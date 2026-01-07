'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Dialog, Button, Flex, Text } from '@/theme';
import type { User } from '@/types';
import { usersQueryKey } from '@/hooks/useUsers';

const API_BASE = 'http://localhost:3002';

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
  const queryClient = useQueryClient();
  const userFullName = user ? `${user.first} ${user.last}` : 'this user';

  const deleteMutation = useMutation({
    mutationFn: async (userId: string) => {
      const res = await fetch(`${API_BASE}/users/${userId}`, {
        method: 'DELETE',
      });
      if (!res.ok) {
        throw new Error('Failed to delete user');
      }
      return res.json();
    },
    onSuccess: () => {
      // Invalidate all user queries to refetch the updated list
      queryClient.invalidateQueries({ queryKey: [usersQueryKey] });
      onOpenChange(false);
    },
  });

  const handleCancel = () => {
    onOpenChange(false);
  };

  const handleConfirm = () => {
    if (user) {
      deleteMutation.mutate(user.id);
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Content maxWidth="488px">
        <Dialog.Title size="5" weight="medium">
          Delete user
        </Dialog.Title>
        <Dialog.Description size="2">
          Are you sure? The user <Text weight="medium">{userFullName}</Text>{' '}
          will be permanently deleted.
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
          <Button
            color="red"
            variant="surface"
            onClick={handleConfirm}
            disabled={deleteMutation.isPending}
          >
            {deleteMutation.isPending ? 'Deleting...' : 'Delete user'}
          </Button>
        </Flex>
      </Dialog.Content>
    </Dialog.Root>
  );
}
