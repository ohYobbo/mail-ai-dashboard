/**
 * PostCSS 构建管线配置。
 * PostCSS pipeline configuration.
 *
 * 当前项目只接入了 Tailwind CSS v4 的官方 PostCSS 插件。
 * The project only uses Tailwind CSS v4's official PostCSS plugin here.
 */
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
