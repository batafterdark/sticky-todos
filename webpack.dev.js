const { merge } = require("webpack-merge");
const common = require("./webpack.common.js");

module.exports = merge(common, {
  mode: "development",
  devtool: "eval-source-map",
  devServer: {
    static: {
      directory: require("path").resolve(__dirname, "dist"),
    },
    hot: true,
    open: true,
  },
});