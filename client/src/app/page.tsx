'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  Box,
  Container,
  Tabs,
  TextField,
  Table,
  Avatar,
  Text,
  Flex,
  DropdownMenu,
  IconButton,
} from '@radix-ui/themes';
import { Button } from '../components/Button';
import {
  MagnifyingGlassIcon,
  PlusIcon,
  DotsHorizontalIcon,
} from '@radix-ui/react-icons';
import type { User, Role, PagedData } from '../types';
import styles from './page.module.css';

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

  return (
    <Box className={styles.pageWrapper}>
      <Container size="3">
        <Box className={styles.card}>
          <Tabs.Root value={activeTab} onValueChange={setActiveTab}>
            <Tabs.List>
              <Tabs.Trigger value="users">Users</Tabs.Trigger>
              <Tabs.Trigger value="roles">Roles</Tabs.Trigger>
            </Tabs.List>

            <Tabs.Content value="users">
              <Flex gap="3" mt="5" mb="5" align="center">
                <Box className={styles.searchWrapper}>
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

              <Table.Root variant="surface" size="1">
                <Table.Header>
                  <Table.Row>
                    <Table.ColumnHeaderCell pl="3">User</Table.ColumnHeaderCell>
                    <Table.ColumnHeaderCell>Role</Table.ColumnHeaderCell>
                    <Table.ColumnHeaderCell>Joined</Table.ColumnHeaderCell>
                    <Table.ColumnHeaderCell width="36px"></Table.ColumnHeaderCell>
                  </Table.Row>
                </Table.Header>

                {/* TODO: loading and error states */}
                <Table.Body>
                  {users.length > 0 ? (
                    users.map((user) => (
                      <Table.Row key={user.id}>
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
                                >
                                  <DotsHorizontalIcon />
                                </IconButton>
                              </DropdownMenu.Trigger>
                              <DropdownMenu.Content>
                                <DropdownMenu.Item>
                                  <Text size="2">Edit user</Text>
                                </DropdownMenu.Item>
                                <DropdownMenu.Item color="red">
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
                      <Table.Cell colSpan={4}>
                        <Text color="gray">No users found</Text>
                      </Table.Cell>
                    </Table.Row>
                  )}
                  <Table.Row>
                    <Table.Cell colSpan={4}>
                      <Flex justify="end" gap="2">
                        {/* TODO: make NextPageButton and PreviousPageButton components */}
                        <Button
                          className={`${styles.paginationButton} ${
                            hasPrev ? styles.active : ''
                          }`}
                          size="1"
                          color="gray"
                          variant={hasPrev ? 'outline' : 'soft'}
                          highContrast={hasPrev}
                          disabled={!hasPrev}
                          onClick={() => setPage((p) => p - 1)}
                        >
                          Previous
                        </Button>
                        <Button
                          className={`${styles.paginationButton} ${
                            hasNext ? styles.active : ''
                          }`}
                          size="1"
                          color="gray"
                          variant={hasNext ? 'outline' : 'soft'}
                          highContrast={hasNext}
                          disabled={!hasNext}
                          onClick={() => setPage((p) => p + 1)}
                        >
                          Next
                        </Button>
                      </Flex>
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
        </Box>
      </Container>
    </Box>
  );
}
