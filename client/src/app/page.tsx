'use client';

import { useState } from 'react';
import {
  Box,
  Container,
  Tabs,
  Table,
  Avatar,
  Text,
  Flex,
  DropdownMenu,
  IconButton,
  Button,
  Dialog,
} from '@/theme';
import { PlusIcon, DotsHorizontalIcon } from '@radix-ui/react-icons';
import { useUsers } from '@/hooks/useUsers';
import { useRolesMap } from '@/hooks/useRoles';
import { PaginationControls } from '@/components/PaginationControls';
import { SearchTextBox } from '@/components/SearchTextBox';
import styles from './page.module.css';
import type { User } from '@/types';

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

// Must be kept in sync with the server's page size
const MAX_PAGE_SIZE = 10;

export default function Home() {
  const [activeTab, setActiveTab] = useState('users');
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [userToDelete, setUserToDelete] = useState<User | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const { data: usersData, isLoading: isUsersLoading } = useUsers({
    page,
    search,
  });
  const rolesMap = useRolesMap();

  const users = usersData?.data ?? [];
  const hasNext = Boolean(usersData?.next);
  const hasPrev = Boolean(usersData?.prev);

  const handleSearch = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const getRoleName = (roleId: string) => {
    return rolesMap[roleId]?.name || 'Unknown';
  };

  return (
    <Container size="3">
      <Box mt="5">
        <Tabs.Root value={activeTab} onValueChange={setActiveTab}>
          <Tabs.List>
            <Tabs.Trigger value="users">Users</Tabs.Trigger>
            <Tabs.Trigger value="roles">Roles</Tabs.Trigger>
          </Tabs.List>

          <Tabs.Content value="users">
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
                  <Table.ColumnHeaderCell pl="3">User</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>Role</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>Joined</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell width="36px"></Table.ColumnHeaderCell>
                </Table.Row>
              </Table.Header>

              <Table.Body>
                {isUsersLoading ? (
                  <Table.Row>
                    <Table.Cell
                      colSpan={4}
                      style={{ height: `${MAX_PAGE_SIZE * 44}px` }}
                    >
                      <Text color="gray">Loading...</Text>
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
                              <IconButton variant="ghost" color="gray" size="1">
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
                      style={{ height: `${MAX_PAGE_SIZE * 44}px` }}
                    >
                      <Text color="gray">No users found</Text>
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
          </Tabs.Content>

          <Tabs.Content value="roles">
            <Box py="5">
              <Text color="gray">Roles tab content coming soon...</Text>
            </Box>
          </Tabs.Content>
        </Tabs.Root>
        <Dialog.Root
          open={isDeleteDialogOpen}
          onOpenChange={(open) => {
            setIsDeleteDialogOpen(open);
            if (!open) {
              setUserToDelete(null);
            }
          }}
        >
          <Dialog.Content maxWidth="400px">
            <Dialog.Title>Delete user</Dialog.Title>
            <Dialog.Description>
              Are you sure? The user{' '}
              <strong>
                {userToDelete
                  ? `${userToDelete.first} ${userToDelete.last}`
                  : 'this user'}
              </strong>{' '}
              will be permanently deleted.
            </Dialog.Description>

            <Flex gap="3" justify="end" mt="4">
              <Button
                type="button"
                variant="outline"
                highContrast={true}
                onClick={() => {
                  setIsDeleteDialogOpen(false);
                  setUserToDelete(null);
                }}
              >
                <Text size="2" weight="medium" color="gray">
                  Cancel
                </Text>
              </Button>
              <Button
                color="red"
                variant="soft"
                onClick={() => {
                  // Deletion not implemented in take-home; close dialog.
                  setIsDeleteDialogOpen(false);
                  setUserToDelete(null);
                }}
              >
                <Text size="2" weight="medium">
                  Delete user
                </Text>
              </Button>
            </Flex>
          </Dialog.Content>
        </Dialog.Root>
      </Box>
    </Container>
  );
}
