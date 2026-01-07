'use client';

import { useEffect, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Dialog, Button, Flex, Text, Box, Spinner } from '@/theme';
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
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!open || !user) {
      setErrorMessage(null);
    }
  }, [open, user]);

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
      setErrorMessage(null);
      onOpenChange(false);
    },
    onError: () => {
      setErrorMessage(
        'Failed to delete user. Please try again in a few seconds.'
      );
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

  const isDeleting = deleteMutation.isPending;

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

        {errorMessage ? (
          <Box mt="3">
            <Text size="2" color="red">
              {errorMessage}
            </Text>
          </Box>
        ) : null}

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
            disabled={isDeleting}
            style={{ position: 'relative' }}
          >
            <Text
              weight="medium"
              style={{
                opacity: isDeleting ? 0 : 1,
                transition: 'opacity 0.2s ease',
              }}
            >
              Delete user
            </Text>
            {isDeleting ? (
              <Flex
                align="center"
                justify="center"
                style={{
                  position: 'absolute',
                  inset: 0,
                }}
              >
                <Spinner size="1" />
              </Flex>
            ) : null}
          </Button>
        </Flex>
      </Dialog.Content>
    </Dialog.Root>
  );
}
