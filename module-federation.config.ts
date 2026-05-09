import { createModuleFederationConfig } from '@module-federation/modern-js-v3';

const PLUGIN_NAME = 'project_stats';

export default createModuleFederationConfig({
  name: PLUGIN_NAME,
  exposes: {
    '.': './src/components/ProviderComponent.tsx',
  },
  shared: {
    react: { singleton: true },
    'react-dom': { singleton: true },
  },
  getPublicPath: `function(){ return window.__ORCA_API_URL__ + "/installed_plugins/${PLUGIN_NAME}/" }`,
});
