export default {
  bracketSpacing: false,
  importOrder: ['^@octaved/(.*)$', '^@types/(.*)$', '^[./]'],
  importOrderCaseInsensitive: true,
  importOrderSeparation: false,
  importOrderSortSpecifiers: true,
  overrides: [
    {
      files: '*.d.ts',
      options: {
        importOrderParserPlugins: ['["typescript", { "dts": true }]'],
      },
    },
  ],
  plugins: ['@trivago/prettier-plugin-sort-imports'],
  printWidth: 120,
  singleQuote: true,
  tabWidth: 2,
  trailingComma: 'all',
};
