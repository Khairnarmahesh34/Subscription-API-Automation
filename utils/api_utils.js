const axios = require('axios');
const config = require('../config/config');
const logger = require('./logger');

class ApiUtils {
  constructor(baseUrl = config.baseUrl, timeout = config.timeout) {
    this.baseUrl = baseUrl;
    this.timeout = timeout;
    this.token = null;
    this.client = axios.create({
      baseURL: baseUrl,
      timeout: timeout,
      headers: {
        'Content-Type': 'application/json',
        'version': 'v1'
      }
    });

    // Add response interceptor for automatic token refresh
    this.client.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (error.response?.status === 401 && this.token) {
          logger.warn('Token expired, attempting refresh');
          await this.refreshToken();
          // Retry the original request
          const originalRequest = error.config;
          originalRequest.headers.Authorization = `Bearer ${this.token}`;
          return this.client(originalRequest);
        }
        return Promise.reject(error);
      }
    );
  }

  setToken(token) {
    this.token = token;
    this.client.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    logger.info('Token set for API client');
  }

  async authenticateSadad(cellnumber, password) {
    try {
      logger.info('Attempting Sadad login', { cellnumber });
      const response = await this.client.get('/ext-auth/login', {
        params: { cellnumber, password }
      });

      if (response.data?.token) {
        this.setToken(response.data.token);
        logger.info('Sadad login successful');
        return response.data;
      } else {
        throw new Error('No token received from Sadad login');
      }
    } catch (error) {
      logger.error('Sadad login failed', { error: error.message });
      throw error;
    }
  }

  async verifySadad(otp, userId) {
    try {
      logger.info('Attempting Sadad verify');
      const response = await this.client.post('/ext-auth/verify', {
        loginToken: this.token,
        otp,
        userId,
        is_sadad_subscription_recurring: true,
        is_login_type: 2
      });

      if (response.data?.token) {
        this.setToken(response.data.token);
        logger.info('Sadad verify successful');
        return response.data;
      } else {
        throw new Error('No token received from Sadad verify');
      }
    } catch (error) {
      logger.error('Sadad verify failed', { error: error.message });
      throw error;
    }
  }

  async authenticateCustomer(cellnumber) {
    try {
      logger.info('Attempting customer login', { cellnumber });
      const response = await this.client.get('/ext-auth/customer/login', {
        params: { cellnumber }
      });

      logger.info('Customer login OTP sent');
      return response.data;
    } catch (error) {
      logger.error('Customer login failed', { error: error.message });
      throw error;
    }
  }

  async verifyCustomer(cellnumber, otp) {
    try {
      logger.info('Attempting customer verify');
      const response = await this.client.post('/ext-auth/customer/verify', {
        cellnumber,
        otp
      });

      if (response.data?.token) {
        this.setToken(response.data.token);
        logger.info('Customer verify successful');
        return response.data;
      } else {
        throw new Error('No token received from customer verify');
      }
    } catch (error) {
      logger.error('Customer verify failed', { error: error.message });
      throw error;
    }
  }

  async refreshToken() {
    try {
      logger.info('Attempting token refresh');
      const response = await this.client.post('/auth/refresh');
      if (response.data?.token) {
        this.setToken(response.data.token);
        logger.info('Token refresh successful');
        return response.data;
      }
    } catch (error) {
      logger.error('Token refresh failed', { error: error.message });
      throw error;
    }
  }

  async get(endpoint, params = {}, expectedStatus = 200) {
    const startTime = Date.now();
    try {
      logger.debug(`GET ${endpoint}`, { params });
      const response = await this.client.get(endpoint, { params });
      const duration = Date.now() - startTime;

      this.validateResponse(response, expectedStatus, duration);

      logger.info(`GET ${endpoint} - Success`, {
        status: response.status,
        duration,
        dataSize: JSON.stringify(response.data).length
      });

      return {
        status: response.status,
        data: response.data,
        duration,
        success: true
      };
    } catch (error) {
      const duration = Date.now() - startTime;
      logger.error(`GET ${endpoint} - Failed`, {
        error: error.message,
        status: error.response?.status,
        duration
      });

      return {
        status: error.response?.status || 500,
        error: error.message,
        duration,
        success: false
      };
    }
  }

  async post(endpoint, data = {}, expectedStatus = 201) {
    const startTime = Date.now();
    try {
      logger.debug(`POST ${endpoint}`, { dataKeys: Object.keys(data) });
      const response = await this.client.post(endpoint, data);
      const duration = Date.now() - startTime;

      this.validateResponse(response, expectedStatus, duration);

      logger.info(`POST ${endpoint} - Success`, {
        status: response.status,
        duration,
        dataSize: JSON.stringify(response.data).length
      });

      return {
        status: response.status,
        data: response.data,
        duration,
        success: true
      };
    } catch (error) {
      const duration = Date.now() - startTime;
      logger.error(`POST ${endpoint} - Failed`, {
        error: error.message,
        status: error.response?.status,
        duration
      });

      return {
        status: error.response?.status || 500,
        error: error.message,
        duration,
        success: false
      };
    }
  }

  async put(endpoint, data = {}, expectedStatus = 200) {
    const startTime = Date.now();
    try {
      logger.debug(`PUT ${endpoint}`, { dataKeys: Object.keys(data) });
      const response = await this.client.put(endpoint, data);
      const duration = Date.now() - startTime;

      this.validateResponse(response, expectedStatus, duration);

      logger.info(`PUT ${endpoint} - Success`, {
        status: response.status,
        duration
      });

      return {
        status: response.status,
        data: response.data,
        duration,
        success: true
      };
    } catch (error) {
      const duration = Date.now() - startTime;
      logger.error(`PUT ${endpoint} - Failed`, {
        error: error.message,
        status: error.response?.status,
        duration
      });

      return {
        status: error.response?.status || 500,
        error: error.message,
        duration,
        success: false
      };
    }
  }

  async delete(endpoint, expectedStatus = 204) {
    const startTime = Date.now();
    try {
      logger.debug(`DELETE ${endpoint}`);
      const response = await this.client.delete(endpoint);
      const duration = Date.now() - startTime;

      this.validateResponse(response, expectedStatus, duration);

      logger.info(`DELETE ${endpoint} - Success`, {
        status: response.status,
        duration
      });

      return {
        status: response.status,
        data: response.data,
        duration,
        success: true
      };
    } catch (error) {
      const duration = Date.now() - startTime;
      logger.error(`DELETE ${endpoint} - Failed`, {
        error: error.message,
        status: error.response?.status,
        duration
      });

      return {
        status: error.response?.status || 500,
        error: error.message,
        duration,
        success: false
      };
    }
  }

  async patch(endpoint, data = {}, expectedStatus = 200) {
    const startTime = Date.now();
    try {
      logger.debug(`PATCH ${endpoint}`, { dataKeys: Object.keys(data) });
      const response = await this.client.patch(endpoint, data);
      const duration = Date.now() - startTime;

      this.validateResponse(response, expectedStatus, duration);

      logger.info(`PATCH ${endpoint} - Success`, {
        status: response.status,
        duration
      });

      return {
        status: response.status,
        data: response.data,
        duration,
        success: true
      };
    } catch (error) {
      const duration = Date.now() - startTime;
      logger.error(`PATCH ${endpoint} - Failed`, {
        error: error.message,
        status: error.response?.status,
        duration
      });

      return {
        status: error.response?.status || 500,
        error: error.message,
        duration,
        success: false
      };
    }
  }

  validateResponse(response, expectedStatus, duration) {
    if (response.status !== expectedStatus) {
      throw new Error(`Expected status ${expectedStatus}, got ${response.status}`);
    }

    if (duration > config.responseTimeThreshold) {
      logger.warn(`Response time exceeded threshold`, {
        endpoint: response.config.url,
        duration,
        threshold: config.responseTimeThreshold
      });
    }
  }

  // Utility method to extract data from collection
  buildUrlFromCollection(pathArray, variables = {}) {
    let url = '';
    pathArray.forEach(segment => {
      if (segment.startsWith('{{') && segment.endsWith('}}')) {
        const varName = segment.slice(2, -2);
        url += variables[varName] || segment;
      } else {
        url += segment;
      }
      url += '/';
    });
    return url.slice(0, -1); // Remove trailing slash
  }
}

module.exports = ApiUtils;