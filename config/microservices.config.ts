export default () => ({
  auth: {
    port: parseInt(process.env.AUTH_MS_PORT ?? '4001', 10),
    host: process.env.AUTH_MS_HOST ?? '0.0.0.0',
  },
});
