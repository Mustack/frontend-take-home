'use client';

import { useState } from 'react';
import {
  Box,
  Button,
  Table,
  Avatar,
  Text,
  Flex,
  DropdownMenu,
  IconButton,
  Spinner,
} from '@/theme';
import {
  PlusIcon,
  DotsHorizontalIcon,
  ExclamationTriangleIcon,
  PersonIcon,
} from '@radix-ui/react-icons';
import { useUsers } from '@/hooks/useUsers';
import { useRolesMap } from '@/hooks/useRoles';
import { PaginationControls } from '@/components/PaginationControls';
import { SearchTextBox } from '@/components/SearchTextBox';
import { DeleteUserDialog } from '@/components/DeleteUserDialog';
import { formatDate } from '@/util/date';
import styles from '@/app/page.module.css';
import type { User } from '@/types';

const MAX_PAGE_SIZE = 10;

export function UsersTab() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [userToDelete, setUserToDelete] = useState<User | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const {
    data: usersData,
    isLoading: isUsersLoading,
    isError: isUsersError,
  } = useUsers({
    page,
    search,
  });
  const {
    rolesMap,
    isLoading: isRolesLoading,
    isError: isRolesError,
  } = useRolesMap();

  const users = usersData?.data ?? [];
  const hasNext = Boolean(usersData?.next);
  const hasPrev = Boolean(usersData?.prev);

  /**
   * We consider the role data as critical to the user table, because we need
   * the role names to render it. It would be confusing if the table rendered
   * but the role names were in some kind of error state.
   */
  const isTableLoading = isUsersLoading || isRolesLoading;
  const hasTableError = isUsersError || isRolesError;

  const handleSearch = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const getRoleName = (roleId: string) => {
    return rolesMap[roleId]?.name || 'Unknown';
  };

  const handleDialogOpenChange = (open: boolean) => {
    setIsDeleteDialogOpen(open);
    if (!open) {
      setUserToDelete(null);
    }
  };

  return (
    <>
      <Flex gap="3" mt="5" mb="5" align="center">
        <Box className={styles.searchWrapper}>
          <SearchTextBox
            placeholder="Search by name..."
            onSearch={handleSearch}
          />
        </Box>
        <Button>
          <PlusIcon />
          Add user
        </Button>
      </Flex>

      <Table.Root variant="surface" size="1">
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeaderCell pl="3">
              <Text weight="medium">User</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell>
              <Text weight="medium">Role</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell>
              <Text weight="medium">Joined</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell width="36px"></Table.ColumnHeaderCell>
          </Table.Row>
        </Table.Header>

        <Table.Body>
          {isTableLoading ? (
            <Table.Row>
              <Table.Cell
                colSpan={4}
                style={{
                  height: `${MAX_PAGE_SIZE * 44}px`,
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
                    Loading users...
                  </Text>
                </Flex>
              </Table.Cell>
            </Table.Row>
          ) : hasTableError ? (
            <Table.Row>
              <Table.Cell
                colSpan={4}
                style={{
                  height: `${MAX_PAGE_SIZE * 44}px`,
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
                    Failed to load users. Please refresh the page in a few
                    seconds.
                  </Text>
                </Flex>
              </Table.Cell>
            </Table.Row>
          ) : users.length > 0 ? (
            users.map((user) => (
              <Table.Row key={user.id} className={styles.tableRow}>
                <Table.Cell py="10px" pl="3">
                  <Flex align="center" gap="3">
                    <Avatar
                      src={user.photo}
                      fallback={`${user.first[0]}${user.last[0]}`}
                      size="1"
                      radius="full"
                    />
                    <Text size="2">
                      {user.first} {user.last}
                    </Text>
                  </Flex>
                </Table.Cell>
                <Table.Cell py="10px">
                  <Flex align="center" height="100%">
                    <Text size="2">{getRoleName(user.roleId)}</Text>
                  </Flex>
                </Table.Cell>
                <Table.Cell py="10px">
                  <Flex align="center" height="100%">
                    <Text size="2">{formatDate(user.createdAt)}</Text>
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
                        <DropdownMenu.Item>
                          <Text size="2">Edit user</Text>
                        </DropdownMenu.Item>
                        <DropdownMenu.Item
                          color="red"
                          onSelect={() => {
                            setUserToDelete(user);
                            setIsDeleteDialogOpen(true);
                          }}
                        >
                          <Text size="2">Delete user</Text>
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
                  height: `${MAX_PAGE_SIZE * 44}px`,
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
                  <PersonIcon
                    width="48"
                    height="48"
                    style={{ color: 'var(--gray-10)' }}
                    aria-hidden="true"
                  />
                  <Text color="gray" size="3" weight="medium">
                    No users found
                  </Text>
                </Flex>
              </Table.Cell>
            </Table.Row>
          )}
          <Table.Row>
            <Table.Cell colSpan={4}>
              <PaginationControls
                hasPrev={hasPrev}
                hasNext={hasNext}
                onPrevious={() => setPage((p) => p - 1)}
                onNext={() => setPage((p) => p + 1)}
              />
            </Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>

      <DeleteUserDialog
        open={isDeleteDialogOpen}
        user={userToDelete}
        onOpenChange={handleDialogOpenChange}
      />
    </>
  );
}
