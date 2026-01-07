'use client';

import { useEffect, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Box, Button, Dialog, Flex, Spinner, Text, TextField } from '@/theme';
import type { Role } from '@/types';
import { rolesQueryKey } from '@/hooks/useRoles';

const API_BASE = 'http://localhost:3002';

type EditRoleDialogProps = {
  open: boolean;
  role: Role | null;
  onOpenChange: (open: boolean) => void;
};

type EditRolePayload = {
  roleId: string;
  name: string;
};

export function EditRoleDialog({
  open,
  role,
  onOpenChange,
}: EditRoleDialogProps) {
  const queryClient = useQueryClient();
  const [roleName, setRoleName] = useState(role?.name ?? '');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    setRoleName(role?.name ?? '');
    setErrorMessage(null);
  }, [role, open]);

  const editRoleMutation = useMutation({
    mutationFn: async ({ roleId, name }: EditRolePayload) => {
      const res = await fetch(`${API_BASE}/roles/${roleId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name }),
      });

      if (!res.ok) {
        const errorBody = await res.json().catch(() => null);
        throw new Error(errorBody?.message ?? 'Failed to update role');
      }

      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [rolesQueryKey] });
      onOpenChange(false);
    },
    onError: (error: Error) => {
      setErrorMessage(
        'Failed to update role. Please try again in a few seconds.'
      );
    },
  });

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    if (!role) {
      return;
    }

    const trimmedName = roleName.trim();
    if (!trimmedName) {
      setErrorMessage('Role name is required');
      return;
    }

    setErrorMessage(null);
    editRoleMutation.mutate({ roleId: role.id, name: trimmedName });
  };

  const handleCancel = () => {
    onOpenChange(false);
  };

  const isSaving = editRoleMutation.isPending;

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Content maxWidth="480px">
        <Dialog.Title size="5" weight="medium">
          Edit role
        </Dialog.Title>
        <Dialog.Description size="2">
          Update the name for{' '}
          <Text weight="medium">{role ? role.name : 'this role'}</Text>.
        </Dialog.Description>

        <form onSubmit={handleSubmit}>
          <Box mt="4">
            <Flex direction="column" gap="2">
              <label htmlFor="role-name">
                <Text size="2" weight="medium">
                  Role name
                </Text>
              </label>
              <TextField.Root
                id="role-name"
                placeholder="Enter role name"
                value={roleName}
                onChange={(event) => setRoleName(event.target.value)}
                autoFocus
              />
            </Flex>
          </Box>

          {errorMessage ? (
            <Box mt="2">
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
              disabled={isSaving}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSaving || roleName.trim().length === 0}
              style={{ position: 'relative' }}
            >
              <Text
                style={{
                  opacity: isSaving ? 0 : 1,
                  transition: 'opacity 0.2s ease',
                }}
              >
                Save changes
              </Text>
              {isSaving ? (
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
        </form>
      </Dialog.Content>
    </Dialog.Root>
  );
}
