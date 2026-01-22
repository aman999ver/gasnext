import path from 'path';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Performance optimizations
  compress: true,
  poweredByHeader: false,
  
  // Image optimization
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  
  // Experimental features for performance
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },
  
  webpack: (config, { isServer, dev }) => {
    // Next.js handles webpack caching automatically, don't override it
    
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
    
    // Optimize CSS processing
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
                  sourceMap: dev, // Only enable source maps in dev
                };
              }
              if (useItem.loader && useItem.loader.includes('postcss-loader')) {
                useItem.options = {
                  ...useItem.options,
                  sourceMap: dev,
                };
              }
            });
          }
        });
      }
    });
    
    return config;
  },
  
  // Optimize on-demand entries
  onDemandEntries: {
    maxInactiveAge: 60 * 1000, // Increased for better caching
    pagesBufferLength: 5, // Increased buffer
  },
  
  // Headers for performance
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin'
          },
        ],
      },
      {
        source: '/:all*(svg|jpg|jpeg|png|gif|ico|webp|avif)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/:all*(css|js)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
