const fs = require('fs');
const path = require('path');
const logger = require('./logger');

class CollectionParser {
  constructor(collectionPath) {
    this.collectionPath = collectionPath;
    this.endpoints = [];
  }

  parse() {
    try {
      const collectionData = JSON.parse(fs.readFileSync(this.collectionPath, 'utf8'));
      this.extractEndpoints(collectionData.item, '');
      logger.info(`Parsed ${this.endpoints.length} endpoints from collection`);
      return this.endpoints;
    } catch (error) {
      logger.error('Failed to parse collection', { error: error.message });
      throw error;
    }
  }

  extractEndpoints(items, folderPath) {
    items.forEach(item => {
      if (item.item) {
        // This is a folder
        const newFolderPath = folderPath ? `${folderPath}/${item.name}` : item.name;
        this.extractEndpoints(item.item, newFolderPath);
      } else {
        // This is a request
        const endpoint = this.extractRequestData(item, folderPath);
        this.endpoints.push(endpoint);
      }
    });
  }

  extractRequestData(item, folderPath) {
    const request = item.request;
    const url = request.url;

    // Build the endpoint path
    let path = '';
    if (url.path) {
      path = url.path.join('/');
    }

    // Extract method
    const method = request.method;

    // Extract headers
    const headers = {};
    if (request.header) {
      request.header.forEach(header => {
        headers[header.key] = header.value;
      });
    }

    // Extract body if present
    let body = null;
    if (request.body && request.body.raw) {
      try {
        body = JSON.parse(request.body.raw);
      } catch (e) {
        body = request.body.raw;
      }
    }

    return {
      id: item.name.replace(/\s+/g, '_').toLowerCase(),
      name: item.name,
      folder: folderPath,
      method,
      path,
      fullUrl: url.raw,
      headers,
      body,
      description: item.request.description || '',
      variables: this.extractVariables(url.raw)
    };
  }

  extractVariables(url) {
    const variables = [];
    const varRegex = /\{\{([^}]+)\}\}/g;
    let match;
    while ((match = varRegex.exec(url)) !== null) {
      variables.push(match[1]);
    }
    return variables;
  }

  getEndpointsByFolder(folderName) {
    return this.endpoints.filter(endpoint => endpoint.folder === folderName);
  }

  getAllFolders() {
    const folders = new Set();
    this.endpoints.forEach(endpoint => {
      if (endpoint.folder) {
        folders.add(endpoint.folder);
      }
    });
    return Array.from(folders);
  }

  generateTestData() {
    const testData = {};

    this.endpoints.forEach(endpoint => {
      const key = endpoint.id;
      testData[key] = {
        positive: this.generatePositiveTestData(endpoint),
        negative: this.generateNegativeTestData(endpoint)
      };
    });

    return testData;
  }

  generatePositiveTestData(endpoint) {
    const testData = {
      description: `Positive test for ${endpoint.name}`,
      method: endpoint.method,
      path: endpoint.path,
      headers: endpoint.headers,
      body: endpoint.body,
      expectedStatus: this.getExpectedStatus(endpoint.method),
      assertions: this.generatePositiveAssertions(endpoint)
    };

    return testData;
  }

  generateNegativeTestData(endpoint) {
    const negativeTests = [];

    // Invalid authentication
    negativeTests.push({
      description: `Negative test - Invalid auth for ${endpoint.name}`,
      method: endpoint.method,
      path: endpoint.path,
      headers: { ...endpoint.headers, Authorization: 'Bearer invalid_token' },
      body: endpoint.body,
      expectedStatus: 401,
      assertions: [
        { type: 'status', expected: 401 },
        { type: 'body', path: 'message', expected: 'Unauthorized' }
      ]
    });

    // Invalid request body (for POST/PUT)
    if (['POST', 'PUT'].includes(endpoint.method) && endpoint.body) {
      negativeTests.push({
        description: `Negative test - Invalid body for ${endpoint.name}`,
        method: endpoint.method,
        path: endpoint.path,
        headers: endpoint.headers,
        body: { invalidField: 'invalidValue' },
        expectedStatus: 400,
        assertions: [
          { type: 'status', expected: 400 },
          { type: 'body', path: 'message', expected: 'Validation error' }
        ]
      });
    }

    // Invalid path parameter
    if (endpoint.path.includes('{{')) {
      negativeTests.push({
        description: `Negative test - Invalid path param for ${endpoint.name}`,
        method: endpoint.method,
        path: endpoint.path.replace(/\{\{[^}]+\}\}/g, 'invalid_id'),
        headers: endpoint.headers,
        body: endpoint.body,
        expectedStatus: 404,
        assertions: [
          { type: 'status', expected: 404 },
          { type: 'body', path: 'message', expected: 'Not found' }
        ]
      });
    }

    return negativeTests;
  }

  generatePositiveAssertions(endpoint) {
    const assertions = [
      { type: 'status', expected: this.getExpectedStatus(endpoint.method) },
      { type: 'responseTime', max: 5000 }
    ];

    // Add body structure assertions based on method
    if (endpoint.method === 'GET') {
      assertions.push({ type: 'body', path: 'data', exists: true });
    } else if (['POST', 'PUT'].includes(endpoint.method)) {
      assertions.push({ type: 'body', path: 'id', exists: true });
      assertions.push({ type: 'body', path: 'created_at', exists: true });
    }

    return assertions;
  }

  getExpectedStatus(method) {
    const statusMap = {
      GET: 200,
      POST: 201,
      PUT: 200,
      DELETE: 204
    };
    return statusMap[method] || 200;
  }
}

module.exports = CollectionParser;