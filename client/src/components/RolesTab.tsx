'use client';

import { Box, DropdownMenu, Flex, IconButton, Table, Text } from '@/theme';
import { formatDate } from '@/util/date';
import { useRoles } from '@/hooks/useRoles';
import { DotsHorizontalIcon } from '@radix-ui/react-icons';

const MAX_ROWS = 10;

export function RolesTab() {
  const { data: roles, isLoading } = useRoles();
  const hasRoles = Boolean(roles && roles.length > 0);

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
              <Table.Cell colSpan={4} style={{ height: `${MAX_ROWS * 44}px` }}>
                <Text color="gray">Loading...</Text>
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
                        <IconButton variant="ghost" color="gray" size="1">
                          <DotsHorizontalIcon />
                        </IconButton>
                      </DropdownMenu.Trigger>
                      <DropdownMenu.Content>
                        <DropdownMenu.Item>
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
              <Table.Cell colSpan={4} style={{ height: `${MAX_ROWS * 44}px` }}>
                <Text color="gray">No roles found</Text>
              </Table.Cell>
            </Table.Row>
          )}
        </Table.Body>
      </Table.Root>
    </Box>
  );
}
