export default () => ({
  httpPort: parseInt(process.env.HTTP_PORT ?? '3000', 10),
});
