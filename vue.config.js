const { defineConfig } = require('@vue/cli-service');
const webpack = require('webpack');

require('events').EventEmitter.defaultMaxListeners = 20;

let proxyTargetLocal = { target: 'https://ecnavy-sit.fsoc.tw', changeOrigin: true, autoRewrite: true };
// let proxyTargetLocal = { target: 'http://10.10.5.238:81', changeOrigin: true, autoRewrite: true };
// let proxyTargetLocal = { target: 'https://localhost:44388', changeOrigin: true, autoRewrite: true };

module.exports = defineConfig({
	productionSourceMap: false,
    transpileDependencies: true,
    chainWebpack: config => {
        config.plugin('provide').use(webpack.ProvidePlugin, [{
            $: 'jquery',
            jquery: 'jquery',
            jQuery: 'jquery',
            'window.jQuery': 'jquery',
            moment: 'moment'
        }]);
        //config.optimization.minimize(false);
        //config.module.rule("jsp").test(/\.jsp$/).use("raw-loader").loader("raw-loader").end();
        //config.module.rule("css").test(/\.css$/).use("css-loader").loader("css-loader").end();
    },
    // configureWebpack: {
    //     plugins: [
    //         new webpack.ProvidePlugin({
    //             $: 'jquery',
    //             jquery: 'jquery',
    //             jQuery: 'jquery',
    //             'window.jQuery': 'jquery',
    //             moment: 'moment'
    //         })
    //     ]
    // },
    publicPath: '/',
    outputDir: '../webapp/app',
    devServer: {
        port: 8081,
        proxy: {
            '^/api': proxyTargetLocal,
            '^/user-content': proxyTargetLocal,
            '^/captcha': proxyTargetLocal
        }
    }
});