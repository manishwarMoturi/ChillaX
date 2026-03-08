const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Student Management System API',
      version: '1.0.0',
      description: 'A comprehensive RESTful API for managing student records with advanced features including CRUD operations, search, filtering, pagination, sorting, statistics, and CSV export.',
      contact: {
        name: 'API Support',
        email: 'support@studentmgmt.com'
      }
    },
    servers: [
      {
        url: 'http://localhost:5000',
        description: 'Development server'
      }
    ],
    tags: [
      {
        name: 'Health',
        description: 'Server health check endpoints'
      },
      {
        name: 'Students',
        description: 'Student management endpoints'
      },
      {
        name: 'Statistics',
        description: 'Analytics and reporting endpoints'
      },
      {
        name: 'Export',
        description: 'Data export endpoints'
      }
    ],
    components: {
      schemas: {
        Student: {
          type: 'object',
          required: ['name', 'rollNo', 'department'],
          properties: {
            _id: {
              type: 'string',
              description: 'Auto-generated MongoDB ObjectId',
              example: '507f1f77bcf86cd799439011'
            },
            name: {
              type: 'string',
              minLength: 2,
              maxLength: 100,
              description: 'Student full name',
              example: 'John Doe'
            },
            rollNo: {
              type: 'string',
              description: 'Unique student roll number (auto-converted to uppercase)',
              example: 'CS2024001'
            },
            department: {
              type: 'string',
              minLength: 2,
              maxLength: 100,
              description: 'Department name',
              example: 'Computer Science'
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Timestamp when student was created'
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Timestamp when student was last updated'
            }
          }
        },
        StudentInput: {
          type: 'object',
          required: ['name', 'rollNo', 'department'],
          properties: {
            name: {
              type: 'string',
              minLength: 2,
              maxLength: 100,
              description: 'Student full name',
              example: 'John Doe'
            },
            rollNo: {
              type: 'string',
              description: 'Unique student roll number',
              example: 'CS2024001'
            },
            department: {
              type: 'string',
              minLength: 2,
              maxLength: 100,
              description: 'Department name',
              example: 'Computer Science'
            }
          }
        },
        SuccessResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: true
            },
            message: {
              type: 'string',
              example: 'Operation successful'
            },
            data: {
              type: 'object'
            }
          }
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false
            },
            message: {
              type: 'string',
              example: 'Error description'
            }
          }
        },
        ValidationError: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false
            },
            message: {
              type: 'string',
              example: 'Validation failed'
            },
            errors: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  msg: {
                    type: 'string',
                    example: 'Name is required'
                  },
                  path: {
                    type: 'string',
                    example: 'name'
                  }
                }
              }
            }
          }
        },
        Pagination: {
          type: 'object',
          properties: {
            totalStudents: {
              type: 'integer',
              example: 100
            },
            currentPage: {
              type: 'integer',
              example: 1
            },
            totalPages: {
              type: 'integer',
              example: 10
            },
            limit: {
              type: 'integer',
              example: 10
            }
          }
        },
        Statistics: {
          type: 'object',
          properties: {
            totalStudents: {
              type: 'integer',
              description: 'Total number of students',
              example: 100
            },
            departmentStats: {
              type: 'array',
              description: 'Department-wise student count (sorted by count descending)',
              items: {
                type: 'object',
                properties: {
                  department: {
                    type: 'string',
                    example: 'Computer Science'
                  },
                  count: {
                    type: 'integer',
                    example: 35
                  }
                }
              }
            }
          }
        }
      }
    }
  },
  apis: ['./routes/*.js', './controllers/*.js']
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
