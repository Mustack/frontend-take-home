'use client';

import { useState } from 'react';
import { Box, Container, Tabs } from '@/theme';
import { UsersTab } from '@/components/UsersTab';
import { RolesTab } from '@/components/RolesTab';

export default function Home() {
  const [activeTab, setActiveTab] = useState('users');

  return (
    <Container size="3">
      <Box mt="5">
        <Tabs.Root value={activeTab} onValueChange={setActiveTab}>
          <Tabs.List>
            <Tabs.Trigger value="users">Users</Tabs.Trigger>
            <Tabs.Trigger value="roles">Roles</Tabs.Trigger>
          </Tabs.List>

          <Tabs.Content value="users">
            <UsersTab />
          </Tabs.Content>

          <Tabs.Content value="roles">
            <RolesTab />
          </Tabs.Content>
        </Tabs.Root>
      </Box>
    </Container>
  );
}
