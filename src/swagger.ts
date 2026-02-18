import swaggerJsdoc from 'swagger-jsdoc';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Bus Traffic Management System API',
      version: '1.0.0',
      description: 'A RESTful API for managing bus traffic, including buses, stations, and routes.',
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Development server'
      }
    ],
    paths: {
      '/api/buses': {
        get: {
          summary: 'Get all buses',
          tags: ['Buses'],
          responses: {
            200: {
              description: 'List of all buses',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      data: {
                        type: 'array',
                        items: { $ref: '#/components/schemas/Bus' }
                      }
                    }
                  }
                }
              }
            }
          }
        },
        post: {
          summary: 'Create a new bus',
          tags: ['Buses'],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/CreateBusDto' }
              }
            }
          },
          responses: {
            201: {
              description: 'Bus created successfully',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      data: { $ref: '#/components/schemas/Bus' },
                      message: { type: 'string' }
                    }
                  }
                }
              }
            },
            400: { description: 'Validation error' }
          }
        }
      },
      '/api/buses/{id}': {
        get: {
          summary: 'Get a bus by ID',
          tags: ['Buses'],
          parameters: [
            { name: 'id', in: 'path', required: true, schema: { type: 'string' } }
          ],
          responses: {
            200: {
              description: 'Bus found',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      data: { $ref: '#/components/schemas/Bus' }
                    }
                  }
                }
              }
            },
            404: { description: 'Bus not found' }
          }
        },
        put: {
          summary: 'Update a bus',
          tags: ['Buses'],
          parameters: [
            { name: 'id', in: 'path', required: true, schema: { type: 'string' } }
          ],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/UpdateBusDto' }
              }
            }
          },
          responses: {
            200: {
              description: 'Bus updated successfully',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      data: { $ref: '#/components/schemas/Bus' },
                      message: { type: 'string' }
                    }
                  }
                }
              }
            },
            400: { description: 'Validation error' },
            404: { description: 'Bus not found' }
          }
        },
        delete: {
          summary: 'Delete a bus',
          tags: ['Buses'],
          parameters: [
            { name: 'id', in: 'path', required: true, schema: { type: 'string' } }
          ],
          responses: {
            200: {
              description: 'Bus deleted successfully',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      message: { type: 'string' }
                    }
                  }
                }
              }
            },
            404: { description: 'Bus not found' }
          }
        }
      },
      '/api/buses/{id}/assign': {
        post: {
          summary: 'Assign a bus to a route',
          tags: ['Buses'],
          parameters: [
            { name: 'id', in: 'path', required: true, schema: { type: 'string' } }
          ],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/AssignBusDto' }
              }
            }
          },
          responses: {
            200: {
              description: 'Bus assigned to route successfully',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      data: { $ref: '#/components/schemas/Bus' },
                      message: { type: 'string' }
                    }
                  }
                }
              }
            },
            400: { description: 'Validation error or bus already assigned' },
            404: { description: 'Bus not found' }
          }
        }
      },
      '/api/buses/{id}/unassign': {
        post: {
          summary: 'Unassign a bus from its route',
          tags: ['Buses'],
          parameters: [
            { name: 'id', in: 'path', required: true, schema: { type: 'string' } }
          ],
          responses: {
            200: {
              description: 'Bus unassigned from route successfully',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      data: { $ref: '#/components/schemas/Bus' },
                      message: { type: 'string' }
                    }
                  }
                }
              }
            },
            400: { description: 'Bus is not assigned to any route' },
            404: { description: 'Bus not found' }
          }
        }
      },
      '/api/stations': {
        get: {
          summary: 'Get all stations',
          tags: ['Stations'],
          responses: {
            200: {
              description: 'List of all stations',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      data: {
                        type: 'array',
                        items: { $ref: '#/components/schemas/Station' }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      },
      '/api/stations/{id}': {
        get: {
          summary: 'Get a station by ID',
          tags: ['Stations'],
          parameters: [
            { name: 'id', in: 'path', required: true, schema: { type: 'string' } }
          ],
          responses: {
            200: {
              description: 'Station found',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      data: { $ref: '#/components/schemas/Station' }
                    }
                  }
                }
              }
            },
            404: { description: 'Station not found' }
          }
        }
      },
      '/api/routes': {
        get: {
          summary: 'Get all routes',
          tags: ['Routes'],
          responses: {
            200: {
              description: 'List of all routes with station details',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      data: {
                        type: 'array',
                        items: { $ref: '#/components/schemas/RouteWithStations' }
                      }
                    }
                  }
                }
              }
            }
          }
        },
        post: {
          summary: 'Create a new route',
          tags: ['Routes'],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/CreateRouteDto' }
              }
            }
          },
          responses: {
            201: {
              description: 'Route created successfully',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      data: { $ref: '#/components/schemas/RouteWithStations' },
                      message: { type: 'string' }
                    }
                  }
                }
              }
            },
            400: { description: 'Validation error (duplicate route, same stations, etc.)' }
          }
        }
      },
      '/api/routes/{id}': {
        get: {
          summary: 'Get a route by ID',
          tags: ['Routes'],
          parameters: [
            { name: 'id', in: 'path', required: true, schema: { type: 'string' } }
          ],
          responses: {
            200: {
              description: 'Route found',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      data: { $ref: '#/components/schemas/RouteWithStations' }
                    }
                  }
                }
              }
            },
            404: { description: 'Route not found' }
          }
        }
      }
    },
    components: {
      schemas: {
        Station: {
          type: 'object',
          properties: {
            id: { type: 'string', example: 'station-1' },
            name: { type: 'string', example: 'Central Station' },
            latitude: { type: 'number', example: 40.7128 },
            longitude: { type: 'number', example: -74.0060 }
          }
        },
        Bus: {
          type: 'object',
          properties: {
            id: { type: 'string', example: 'bus-1' },
            model: { type: 'string', example: 'Mercedes-Benz Citaro' },
            passengersLimit: { type: 'integer', example: 45 },
            assignedRouteId: { type: 'string', nullable: true, example: null }
          }
        },
        Route: {
          type: 'object',
          properties: {
            id: { type: 'string', example: 'route-1' },
            stationAId: { type: 'string', example: 'station-1' },
            stationBId: { type: 'string', example: 'station-2' }
          }
        },
        RouteWithStations: {
          type: 'object',
          properties: {
            id: { type: 'string', example: 'route-1' },
            stationAId: { type: 'string', example: 'station-1' },
            stationBId: { type: 'string', example: 'station-2' },
            stationA: { $ref: '#/components/schemas/Station' },
            stationB: { $ref: '#/components/schemas/Station' }
          }
        },
        CreateBusDto: {
          type: 'object',
          required: ['model', 'passengersLimit'],
          properties: {
            model: { type: 'string', example: 'Volvo 7900 Electric' },
            passengersLimit: { type: 'integer', minimum: 1, example: 50 }
          }
        },
        UpdateBusDto: {
          type: 'object',
          properties: {
            model: { type: 'string', example: 'Volvo 7900 Electric' },
            passengersLimit: { type: 'integer', minimum: 1, example: 50 }
          }
        },
        CreateRouteDto: {
          type: 'object',
          required: ['stationAId', 'stationBId'],
          properties: {
            stationAId: { type: 'string', example: 'station-1' },
            stationBId: { type: 'string', example: 'station-2' }
          }
        },
        AssignBusDto: {
          type: 'object',
          required: ['routeId'],
          properties: {
            routeId: { type: 'string', example: 'route-1' }
          }
        },
        Error: {
          type: 'object',
          properties: {
            error: { type: 'string', example: 'Validation failed' },
            details: {
              type: 'array',
              items: { type: 'string' },
              example: ['passengersLimit: Passengers limit must be a positive integer']
            }
          }
        }
      }
    }
  },
  apis: []
};

export const swaggerSpec = swaggerJsdoc(options);
