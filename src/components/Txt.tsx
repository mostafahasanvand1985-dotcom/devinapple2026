import { Text, type TextProps, type TextStyle } from 'react-native';
import { fontFamily, fontSize, palette } from '@/theme/tokens';

type Weight = 'regular' | 'medium' | 'bold';
type Size = keyof typeof fontSize;

interface Props extends TextProps {
  weight?: Weight;
  size?: Size;
  color?: string;
  align?: TextStyle['textAlign'];
}

/** RTL-aware text primitive bound to the Vazirmatn type scale. */
export function Txt({
  weight = 'regular',
  size = 'md',
  color = palette.ink,
  align = 'right',
  style,
  ...rest
}: Props) {
  return (
    <Text
      {...rest}
      style={[
        {
          fontFamily: fontFamily[weight],
          fontSize: fontSize[size],
          color,
          textAlign: align,
          writingDirection: 'rtl',
        },
        style,
      ]}
    />
  );
}
