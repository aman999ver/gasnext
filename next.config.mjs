import path from 'path';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Disable all experimental features
  experimental: {
    esmExternals: false,
    webpackBuildWorker: false,
  },
  
  webpack: (config, { isServer, dev }) => {
    // Completely disable webpack cache for development
    if (dev) {
      config.cache = false;
    }
    
    // Fix for Windows path issues with spaces
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      path: false,
      os: false,
      crypto: false,
    };
    
    // Handle Windows absolute paths properly
    if (process.platform === 'win32') {
      config.resolve.modules = [
        ...config.resolve.modules,
        'node_modules',
      ];
      
      // Fix path resolution for Windows
      config.resolve.alias = {
        ...config.resolve.alias,
        '@': path.resolve(process.cwd(), 'src'),
      };
    }
    
    // Ensure CSS processing works correctly
    config.module.rules.forEach((rule) => {
      if (rule.oneOf) {
        rule.oneOf.forEach((oneOfRule) => {
          if (oneOfRule.use && Array.isArray(oneOfRule.use)) {
            oneOfRule.use.forEach((useItem) => {
              if (useItem.loader && useItem.loader.includes('css-loader')) {
                useItem.options = {
                  ...useItem.options,
                  importLoaders: 1,
                  modules: false,
                  sourceMap: false,
                };
              }
              if (useItem.loader && useItem.loader.includes('postcss-loader')) {
                useItem.options = {
                  ...useItem.options,
                  sourceMap: false,
                };
              }
            });
          }
        });
      }
    });
    
    return config;
  },
  
  // Disable webpack 5 persistent caching
  onDemandEntries: {
    maxInactiveAge: 25 * 1000,
    pagesBufferLength: 2,
  },
};

export default nextConfig;
