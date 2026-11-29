const fs = require('node:fs');
const path = require('node:path');
const express = require('express');
const swaggerUi = require('swagger-ui-express');
const authRoutes = require('./routes/authRoutes.cjs');
const pengaduanRoutes = require('./routes/pengaduanRoutes.cjs');
const { notFoundHandler, errorHandler } = require('./middleware/errorMiddleware.cjs');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'SIMADU API berjalan. Akses dokumentasi di /api-docs',
  });
});

const openApiPath = path.join(__dirname, 'docs', 'openapi.json');
if (fs.existsSync(openApiPath)) {
  const openApiDoc = JSON.parse(fs.readFileSync(openApiPath, 'utf-8'));
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openApiDoc));
}

app.use('/api/auth', authRoutes);
app.use('/api/pengaduan', pengaduanRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;