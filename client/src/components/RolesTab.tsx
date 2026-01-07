'use client';

import { useState } from 'react';
import {
  Box,
  DropdownMenu,
  Flex,
  IconButton,
  Spinner,
  Table,
  Text,
} from '@/theme';
import { formatDate } from '@/util/date';
import { useRoles } from '@/hooks/useRoles';
import {
  DotsHorizontalIcon,
  ExclamationTriangleIcon,
  FileIcon,
} from '@radix-ui/react-icons';
import type { Role } from '@/types';
import { EditRoleDialog } from '@/components/EditRoleDialog';

const PLACEHOLDER_ROWS = 10;
const PLACEHOLDER_ROW_HEIGHT = 44;

export function RolesTab() {
  const { data: roles, isLoading, isError } = useRoles();
  const [roleToEdit, setRoleToEdit] = useState<Role | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const hasRoles = Boolean(roles && roles.length > 0);

  const handleEditDialogOpenChange = (open: boolean) => {
    setIsEditDialogOpen(open);
    if (!open) {
      setRoleToEdit(null);
    }
  };

  return (
    <Box py="5">
      <Table.Root variant="surface" size="1">
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeaderCell pl="3">
              <Text weight="medium">Role</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell>
              <Text weight="medium">Description</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell width="160px">
              <Text weight="medium">Created</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell width="36px"></Table.ColumnHeaderCell>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {isLoading ? (
            <Table.Row>
              <Table.Cell
                colSpan={4}
                style={{
                  height: `${PLACEHOLDER_ROWS * PLACEHOLDER_ROW_HEIGHT}px`,
                  padding: 0,
                }}
              >
                <Flex
                  direction="column"
                  align="center"
                  justify="center"
                  gap="3"
                  height="100%"
                  style={{ textAlign: 'center' }}
                >
                  <Spinner size="3" />
                  <Text color="gray" size="3" weight="medium">
                    Loading roles...
                  </Text>
                </Flex>
              </Table.Cell>
            </Table.Row>
          ) : isError ? (
            <Table.Row>
              <Table.Cell
                colSpan={4}
                style={{
                  height: `${PLACEHOLDER_ROWS * PLACEHOLDER_ROW_HEIGHT}px`,
                  padding: 0,
                }}
              >
                <Flex
                  direction="column"
                  align="center"
                  justify="center"
                  gap="3"
                  height="100%"
                  style={{ textAlign: 'center' }}
                >
                  <ExclamationTriangleIcon
                    width="48"
                    height="48"
                    style={{ color: 'var(--red-10)' }}
                    aria-hidden="true"
                  />
                  <Text color="red" size="3" weight="medium">
                    Failed to load roles. Please refresh the page in a few
                    seconds.
                  </Text>
                </Flex>
              </Table.Cell>
            </Table.Row>
          ) : hasRoles && roles ? (
            roles.map((role) => (
              <Table.Row key={role.id}>
                <Table.Cell py="10px" pl="3">
                  <Flex direction="column" justify="center" height="100%">
                    <Text size="2" weight="medium">
                      {role.name}
                    </Text>
                  </Flex>
                </Table.Cell>
                <Table.Cell py="10px">
                  <Text size="2" color="gray">
                    {role.description || '—'}
                  </Text>
                </Table.Cell>
                <Table.Cell py="10px">
                  <Flex align="center" height="100%">
                    <Text size="2">{formatDate(role.createdAt)}</Text>
                  </Flex>
                </Table.Cell>
                <Table.Cell py="10px" pr="3">
                  <Flex align="center" height="100%">
                    <DropdownMenu.Root dir="rtl">
                      <DropdownMenu.Trigger>
                        <IconButton
                          variant="ghost"
                          color="gray"
                          size="1"
                          radius="full"
                        >
                          <DotsHorizontalIcon />
                        </IconButton>
                      </DropdownMenu.Trigger>
                      <DropdownMenu.Content>
                        <DropdownMenu.Item
                          onSelect={() => {
                            setRoleToEdit(role);
                            setIsEditDialogOpen(true);
                          }}
                        >
                          <Text size="2">Edit role</Text>
                        </DropdownMenu.Item>
                        <DropdownMenu.Item color="red">
                          <Text size="2">Delete role</Text>
                        </DropdownMenu.Item>
                      </DropdownMenu.Content>
                    </DropdownMenu.Root>
                  </Flex>
                </Table.Cell>
              </Table.Row>
            ))
          ) : (
            <Table.Row>
              <Table.Cell
                colSpan={4}
                style={{
                  height: `${PLACEHOLDER_ROWS * PLACEHOLDER_ROW_HEIGHT}px`,
                  padding: 0,
                }}
              >
                <Flex
                  direction="column"
                  align="center"
                  justify="center"
                  gap="3"
                  height="100%"
                  style={{ textAlign: 'center' }}
                >
                  <FileIcon
                    width="48"
                    height="48"
                    style={{ color: 'var(--gray-10)' }}
                    aria-hidden="true"
                  />
                  <Text color="gray" size="3" weight="medium">
                    No roles found
                  </Text>
                </Flex>
              </Table.Cell>
            </Table.Row>
          )}
        </Table.Body>
      </Table.Root>
      <EditRoleDialog
        open={isEditDialogOpen}
        role={roleToEdit}
        onOpenChange={handleEditDialogOpenChange}
      />
    </Box>
  );
}
