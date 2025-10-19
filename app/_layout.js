import { Stack } from 'expo-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

export default function Layout() {
  return (
    <QueryClientProvider client={queryClient}>
      <Stack>
        <Stack.Screen name="index" options={{ title: 'Video Diary App' }} />
        <Stack.Screen name="[id]" options={{ title: 'Video Detayları' }} />
        <Stack.Screen name="edit/[id]" options={{ title: 'Video Düzenle' }} />
      </Stack>
    </QueryClientProvider>
  );
}
