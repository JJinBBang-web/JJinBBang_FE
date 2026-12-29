import { useLocalSearchParams } from 'expo-router';

import { ContentDetailScreen } from '@/screens/ContentDetail/ContentDetailScreen';

export default function ContentDetailEntry() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return <ContentDetailScreen contentId={id} />;
}
