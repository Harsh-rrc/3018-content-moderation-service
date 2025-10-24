import swaggerJSDoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Content Moderation API',
      version: '1.0.0',
      description: 'API for content moderation and user management',
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Development server',
      },
    ],
  },
  apis: ['./src/api/v1/routes/*.ts', './src/api/v1/controllers/*.ts'], // Paths to files containing OpenAPI definitions
};

export const generateSwaggerSpec = () => {
  return swaggerJSDoc(options);
};
