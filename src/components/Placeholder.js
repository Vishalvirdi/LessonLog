import { Text, View } from 'react-native';

export default function Placeholder({ text }) {
  return (
    <View className="mt-2 rounded-2xl border border-outline bg-surface p-5">
      <Text className="text-muted">{text}</Text>
    </View>
  );
}
