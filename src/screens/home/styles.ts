import { StyleSheet } from 'react-native';
import { colors, fontSize } from '../../theme';
const useStyle = () => {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.white,
      paddingHorizontal: 16,
      gap:10,
      justifyContent:'center'
    },
    text: {
      color: colors.black,
      fontSize: fontSize.standard,
      textAlign: 'center',
      fontWeight: '500',
    },
  });
};
export default useStyle;
