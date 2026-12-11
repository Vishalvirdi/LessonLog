import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Shared page shell: bold title, muted subtitle, light background (docs/DESIGN.md).
export default function Screen({ title, subtitle, badge, children }) {
  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-background">
      <View className="flex-row items-start justify-between px-5 pt-4 pb-3">
        <View className="flex-1">
          <Text className="text-2xl font-bold text-slate-900">{title}</Text>
          {subtitle ? <Text className="mt-1 text-sm text-muted">{subtitle}</Text> : null}
        </View>
        {badge ? (
          <View className="h-7 w-7 items-center justify-center rounded-md bg-lplate">
            <Text className="font-bold text-white">L</Text>
          </View>
        ) : null}
      </View>
      <View className="flex-1 px-5">{children}</View>
    </SafeAreaView>
  );
}
