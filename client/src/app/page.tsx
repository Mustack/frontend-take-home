'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  Box,
  Container,
  Tabs,
  TextField,
  Button,
  Table,
  Avatar,
  Text,
  Flex,
  DropdownMenu,
  IconButton,
} from '@radix-ui/themes';
import {
  MagnifyingGlassIcon,
  PlusIcon,
  DotsHorizontalIcon,
} from '@radix-ui/react-icons';
import type { User, Role, PagedData } from '../types';

const API_BASE = 'http://localhost:3002';

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function Home() {
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState<User[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [rolesMap, setRolesMap] = useState<Record<string, Role>>({});
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [hasNext, setHasNext] = useState(false);
  const [hasPrev, setHasPrev] = useState(false);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  // TODO: move this into a hook and use swr or tanstack query
  const fetchRoles = useCallback(async () => {
    try {
      const map: Record<string, Role> = {};
      let page = 1;
      let hasMore = true;

      while (hasMore) {
        const res = await fetch(`${API_BASE}/roles?page=${page}`);
        const data: PagedData<Role> = await res.json();
        data.data.forEach((role) => {
          map[role.id] = role;
        });
        if (page === 1) {
          setRoles(data.data);
        }
        hasMore = data.next !== null;
        page++;
      }

      setRolesMap(map);
    } catch (error) {
      // TODO: handle error
      console.error('Failed to fetch roles:', error);
    }
  }, []);

  // TODO: move this into a hook and use swr or tanstack query
  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const searchParam = search ? `&search=${encodeURIComponent(search)}` : '';
      const res = await fetch(`${API_BASE}/users?page=${page}${searchParam}`);
      const data: PagedData<User> = await res.json();
      setUsers(data.data);
      setTotalPages(data.pages);
      setHasNext(data.next !== null);
      setHasPrev(data.prev !== null);
    } catch (error) {
      // TODO: handle error
      console.error('Failed to fetch users:', error);
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  useEffect(() => {
    fetchRoles();
  }, [fetchRoles]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // TODO: Add debounce to the search input
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setPage(1);
  };

  const getRoleName = (roleId: string) => {
    return rolesMap[roleId]?.name || 'Unknown';
  };

  // TODO: move css to css modules
  return (
    <Box
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--gray-2)',
        padding: '40px 0',
      }}
    >
      <Container size="3">
        <Box
          style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '24px',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
          }}
        >
          <Tabs.Root value={activeTab} onValueChange={setActiveTab}>
            <Tabs.List>
              <Tabs.Trigger value="users">Users</Tabs.Trigger>
              <Tabs.Trigger value="roles">Roles</Tabs.Trigger>
            </Tabs.List>

            <Tabs.Content value="users">
              <Flex gap="3" mt="5" mb="5" align="center">
                <Box style={{ flex: 1 }}>
                  <TextField.Root
                    placeholder="Search by name..."
                    value={search}
                    onChange={handleSearch}
                  >
                    <TextField.Slot>
                      <MagnifyingGlassIcon height="16" width="16" />
                    </TextField.Slot>
                  </TextField.Root>
                </Box>
                <Button>
                  <PlusIcon />
                  Add user
                </Button>
              </Flex>

              <Table.Root>
                <Table.Header>
                  <Table.Row>
                    <Table.ColumnHeaderCell>User</Table.ColumnHeaderCell>
                    <Table.ColumnHeaderCell>Role</Table.ColumnHeaderCell>
                    <Table.ColumnHeaderCell>Joined</Table.ColumnHeaderCell>
                    <Table.ColumnHeaderCell width="48px"></Table.ColumnHeaderCell>
                  </Table.Row>
                </Table.Header>

                {/* TODO: loading and error states */}
                <Table.Body>
                  {users.length > 0 ? (
                    users.map((user) => (
                      <Table.Row key={user.id}>
                        <Table.Cell>
                          <Flex align="center" gap="3">
                            <Avatar
                              src={user.photo}
                              fallback={`${user.first[0]}${user.last[0]}`}
                              size="2"
                              radius="full"
                            />
                            <Text weight="medium">
                              {user.first} {user.last}
                            </Text>
                          </Flex>
                        </Table.Cell>
                        <Table.Cell>
                          <Text color="gray">{getRoleName(user.roleId)}</Text>
                        </Table.Cell>
                        <Table.Cell>
                          <Text color="gray">{formatDate(user.createdAt)}</Text>
                        </Table.Cell>
                        <Table.Cell>
                          <DropdownMenu.Root>
                            <DropdownMenu.Trigger>
                              <IconButton variant="ghost" color="gray">
                                <DotsHorizontalIcon />
                              </IconButton>
                            </DropdownMenu.Trigger>
                            <DropdownMenu.Content>
                              <DropdownMenu.Item>Edit user</DropdownMenu.Item>
                              <DropdownMenu.Separator />
                              <DropdownMenu.Item color="red">
                                Delete user
                              </DropdownMenu.Item>
                            </DropdownMenu.Content>
                          </DropdownMenu.Root>
                        </Table.Cell>
                      </Table.Row>
                    ))
                  ) : (
                    <Table.Row>
                      <Table.Cell colSpan={4}>
                        <Text color="gray">No users found</Text>
                      </Table.Cell>
                    </Table.Row>
                  )}
                </Table.Body>
              </Table.Root>

              <Flex justify="end" gap="2" mt="4">
                <Button
                  variant="soft"
                  color="gray"
                  disabled={!hasPrev}
                  onClick={() => setPage((p) => p - 1)}
                >
                  Previous
                </Button>
                <Button
                  variant="outline"
                  disabled={!hasNext}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Next
                </Button>
              </Flex>
            </Tabs.Content>

            <Tabs.Content value="roles">
              <Box py="5">
                <Text color="gray">Roles tab content coming soon...</Text>
              </Box>
            </Tabs.Content>
          </Tabs.Root>
        </Box>
      </Container>
    </Box>
  );
}
