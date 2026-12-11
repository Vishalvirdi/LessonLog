import Screen from '../../components/Screen';
import Placeholder from '../../components/Placeholder';

export default function TodayScreen() {
  return (
    <Screen title="Today" subtitle="No lessons booked yet" badge>
      <Placeholder text="Today's diary arrives in Stage 4." />
    </Screen>
  );
}
