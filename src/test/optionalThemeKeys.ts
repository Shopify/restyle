import composeRestyleFunctions from '../composeRestyleFunctions';
import createTheme from '../createTheme';
import {
  border,
  position,
  BorderProps,
  PositionProps,
} from '../restyleFunctions';

// Type-only check, run by `tsc`: a theme without the optional `borderRadii`
// and `zIndices` keys must still accept `border` and `position`
const theme = createTheme({colors: {}, spacing: {}});
type Theme = typeof theme;

composeRestyleFunctions<Theme, BorderProps<Theme> & PositionProps<Theme>>([
  border,
  position,
]);
