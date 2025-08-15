
import {StyleSheet} from 'react-native';
import {colors,  fontSize,} from '../../../theme';
const useStyle = () => {
  return StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.lightBlue,
      paddingVertical: 15,
      borderRadius: 10,
    },
    disabled: {
      opacity: 0.5,
    },
    iconButton: {
      padding: 10,
    },
    iconView: {
      marginRight: 10,
    },
    text: {
      color: colors.white,
      fontSize: fontSize.standard,
      fontWeight: '600',
    },
  });
};
export default useStyle;