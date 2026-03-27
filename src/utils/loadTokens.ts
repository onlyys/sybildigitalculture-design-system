import variablesData from '../../tokens/variables.json';
import colorsData from '../../tokens/colors.json';
import textStylesData from '../../tokens/textStyles.json';

// Process variables.json - it's an array of objects
const variables: Record<string, any> = {};
variablesData.forEach((item: any) => {
  const key = Object.keys(item)[0];
  const modes = item[key].modes['Mode 1'];
  variables[key] = {};
  Object.keys(modes).forEach((subKey) => {
    variables[key][subKey] = modes[subKey].$value;
  });
});

// Colors is already an object
const colors = colorsData;

// Process textStyles.json
const textStyles: Record<string, any> = {};
textStylesData.textStyles.forEach((style: any) => {
  textStyles[style.name] = {
    fontFamily: style.fontFamily,
    fontWeight: style.fontWeight,
    fontSize: `${style.fontSize}px`,
    letterSpacing: style.letterSpacing.value + (style.letterSpacing.unit === 'PERCENT' ? '%' : 'px'),
    textTransform: style.textCase === 'UPPER' ? 'uppercase' : 'none',
  };
});

export const tokens = {
  variables,
  colors,
  textStyles,
};

export type Tokens = typeof tokens;