import { Text, View } from 'react-native';
import { SafeScreen, Button } from '../../components';
import { multiply } from 'react-native-sdkexmaple';
import useStyle from './styles';
import useHome from './useHome';

const Home = () => {
  const styles = useStyle();
  const {} = useHome();

  return (
    <SafeScreen>
      <View style={styles.container}>
        <Text style={styles.text}>Dashboard</Text>
        <Text>Result: {multiply(2, 3)}</Text>
        <Button text="Go" />
      </View>
    </SafeScreen>
  );
};

export default Home;
