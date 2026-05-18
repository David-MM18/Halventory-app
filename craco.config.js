// craco.config.js
const webpack = require('webpack'); 

module.exports = {
  webpack: {
    configure: (webpackConfig) => {
      // 1. Configurar los sustitutos (polyfills) para los módulos de Node
      webpackConfig.resolve.fallback = {
        "crypto": require.resolve("crypto-browserify"),
        "stream": require.resolve("stream-browserify"),
        "buffer": require.resolve("buffer/"),
        "util": require.resolve("util/"),
        "setImmediate": require.resolve("setimmediate"),
        "process": false,
        // 🚨 ¡NUEVA LÍNEA A AGREGAR! 🚨
        "vm": require.resolve("vm-browserify"),
        // Si el error de 'fs' (filesystem) persiste, puedes añadir:
        "fs": false, 
        "os": false, 
        "path": false,
      };

      // 2. Hacer que Buffer esté disponible globalmente (necesario por JWT/jws)
      webpackConfig.plugins.push(
        new webpack.ProvidePlugin({
          Buffer: ['buffer', 'Buffer'],
        })
      );

      webpackConfig.plugins.push(
        new webpack.ProvidePlugin({
          process: 'process/browser', 
        })
      );

      return webpackConfig;
    },
  },
};