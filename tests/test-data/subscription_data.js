const CollectionParser = require('../../utils/collection_parser');
const path = require('path');

// Parse the collection to generate comprehensive test data
const collectionPath = path.join(__dirname, '../../collection/subscription_api_collection.json');
const parser = new CollectionParser(collectionPath);
const endpoints = parser.parse();

module.exports = {
  // Authentication test data
  auth: {
    sadad: {
      valid: {
        cellnumber: process.env.SADAD_CELLNUMBER || '12213182',
        password: process.env.SADAD_PASSWORD || 'SadadPass@123@',
        otp: '784512',
        deviceId: 'device123'
      },
      invalid: {
        cellnumber: '00000000',
        password: 'wrongpass',
        otp: '000000',
        deviceId: 'invalid_device'
      }
    },
    customer: {
      valid: {
        cellnumber: process.env.CUSTOMER_CELLNUMBER || '12213182',
        otp: process.env.CUSTOMER_OTP || '784512'
      },
      invalid: {
        cellnumber: '0000000000',
        otp: '000000'
      }
    }
  },

  // Plan management test data
  plans: {
    valid: {
      name: 'Basic',
      plan_code: 'BASIC_001',
      description: 'Plan Creation: Up to 5 plans, Max Subscription: 200, Billing Type: Auto & Manual, Sub-Users (Team Members): Add Up to 5, Auto-Renewal: Supported, Activation Links: Public only supported, Reports & Analytics: MRR, Churn, Trends + Export, Communications: SMS, Email, WhatsApp',
      currency: 'QAR',
      billing_type: 1, // 1=recurring, 2=one-time
      plan_status: 1, // 1=active
      tiers: [
        {
          name: 'Basic Tier',
          description: 'Basic subscription tier',
          setup_fee: 0.00,
          trial_days: 0,
          frequencies: [
            {
              frequency: 'yearly',
              price: 600.00,
              discounted_price: 500.00
            }
          ]
        }
      ]
    },
    growth: {
      name: 'Growth',
      plan_code: 'GROWTH_001',
      description: 'Most Popular - Plan Creation: Up to 20 plans, Max Subscription: 1,000, Billing Type: Auto & Manual, Auto-Renewal: Supported, Trial Support: Up to 90 days, Activation Links: Public & Private link supported, Sub-Users (Team Members): Add Up to 10, Reports & Analytics: MRR, Churn, Trends + Export, Retry & Dunning: Basic retry (3 attempts), Webhook: Supported, Branding & UI customization for Checkout: Supported, API Access: Limited (plans + subs), Promo Coupon Codes: Supported, Bulk Customer Upload: Via CSV/Excel, Discounted Billing Price Options: Supported, Upgrade/Downgrade Tiers: Supported, Communications: SMS, Email, WhatsApp',
      currency: 'QAR',
      billing_type: 1,
      plan_status: 1,
      tiers: [
        {
          name: 'Growth Tier',
          description: 'Growth subscription tier',
          setup_fee: 0.00,
          trial_days: 90,
          frequencies: [
            {
              frequency: 'yearly',
              price: 1200.00,
              discounted_price: 1000.00
            }
          ]
        }
      ]
    },
    advanced: {
      name: 'Advanced',
      plan_code: 'ADVANCED_001',
      description: 'Plan Creation: Unlimited, Max Subscription: Unlimited, Billing Type: Auto & Manual, Auto-Renewal: Supported, Trial Support: Up to 90 days, Activation Links: Public & Private link supported, Sub-Users (Team Members): Add Up to 50, Reports & Analytics: MRR, Churn, Trends + Export, Retry & Dunning: Basic retry (3 attempts), Webhook: Supported, Branding & UI customization for Checkout: Supported, API Access: Full (CRUD + Event), Promo Coupon Codes: Supported, Bulk Customer Upload: Via CSV/Excel, Discounted Billing Price Options: Supported, Upgrade/Downgrade Tiers: Supported, Communications: SMS, Email, WhatsApp',
      currency: 'QAR',
      billing_type: 1,
      plan_status: 1,
      tiers: [
        {
          name: 'Advanced Tier',
          description: 'Advanced subscription tier',
          setup_fee: 0.00,
          trial_days: 90,
          frequencies: [
            {
              frequency: 'yearly',
              price: 2400.00,
              discounted_price: 2000.00
            }
          ]
        }
      ]
    },
    invalid: {
      name: '',
      plan_code: '',
      currency: 'INVALID',
      billing_type: 99
    },
    draft: {
      name: 'Draft Plan',
      plan_code: 'DRAFT_001',
      plan_status: 3 // draft
    }
  },

  // Subscription test data
  subscriptions: {
    valid: {
      plan_id: 1,
      tier_id: 1,
      frequency_id: 1,
      customer_id: 1,
      payment_method: 'card',
      card_id: 'card_123'
    },
    invalid: {
      plan_id: 99999,
      tier_id: 99999,
      frequency_id: 99999
    }
  },

  // Wallet test data
  wallet: {
    valid: {
      card_number: '4111111111111111',
      expiry_month: 12,
      expiry_year: 2025,
      cvv: '123',
      cardholder_name: 'Test User'
    },
    invalid: {
      card_number: '1234567890123456',
      expiry_month: 13,
      expiry_year: 2020,
      cvv: '12',
      cardholder_name: ''
    }
  },

  // File upload test data
  files: {
    valid: {
      filename: 'test_file.txt',
      content: 'Test file content',
      contentType: 'text/plain'
    },
    invalid: {
      filename: '',
      content: null
    }
  },

  // Cron job test data
  cronJobs: {
    valid: {
      job_name: 'test_job',
      schedule: '0 0 * * *',
      job_type: 'data_cleanup'
    },
    invalid: {
      job_name: '',
      schedule: 'invalid_cron'
    }
  },

  // Language test data
  languages: {
    valid: {
      text: 'Hello World',
      target_lang: 'ar'
    },
    invalid: {
      text: '',
      target_lang: 'invalid'
    }
  },

  // Service provider test data
  serviceProviders: {
    valid: {
      provider_name: 'test_provider',
      provider_type: 'payment'
    },
    invalid: {
      provider_name: '',
      provider_type: 'invalid'
    }
  },

  // Audit log test data
  auditLogs: {
    valid: {
      action: 'user_login',
      entity_type: 'user',
      entity_id: 1,
      details: { ip: '192.168.1.1' }
    }
  },

  // Notification test data
  notifications: {
    valid: {
      event_type: 'subscription_created',
      channel: 'email',
      template: 'subscription_welcome'
    },
    invalid: {
      event_type: '',
      channel: 'invalid'
    },
    preferences: {
      valid: {
        email_notifications: true,
        sms_notifications: false,
        push_notifications: true
      },
      invalid: {
        email_notifications: 'invalid'
      }
    },
    settings: {
      valid: {
        merchant_id: 4628,
        email_settings: {
          subscription_created: true,
          payment_failed: true
        },
        sms_settings: {
          subscription_created: false,
          payment_failed: true
        }
      },
      invalid: {
        merchant_id: ''
      }
    }
  },

  // Branding test data
  branding: {
    valid: {
      primary_color: '#007bff',
      logo_url: 'https://example.com/logo.png',
      company_name: 'Test Company'
    },
    invalid: {
      primary_color: 'invalid_color',
      logo_url: 'not_a_url',
      company_name: ''
    }
  },

  // Discount coupon test data
  coupons: {
    valid: {
      code: 'SAVE20',
      discount_type: 'percentage',
      discount_value: 20,
      max_uses: 100
    },
    invalid: {
      code: '',
      discount_value: -10
    }
  },

  // Webhook test data
  webhooks: {
    valid: {
      url: 'https://example.com/webhook',
      events: ['subscription.created', 'payment.succeeded'],
      secret: 'webhook_secret_123'
    },
    invalid: {
      url: 'not_a_url',
      events: []
    }
  },

  // Customer test data
  customers: {
    valid: {
      name: 'John Doe',
      email: 'john@example.com',
      mobile: '1234567890',
      address: {
        street: '123 Main St',
        city: 'Riyadh',
        country: 'Saudi Arabia'
      }
    },
    invalid: {
      name: '',
      email: 'invalid_email',
      mobile: '123'
    }
  },

  // Team management test data
  team: {
    valid: {
      email: 'member@example.com',
      role: 'admin',
      permissions: ['read', 'write', 'delete']
    },
    invalid: {
      email: 'invalid_email',
      role: 'invalid_role'
    },
    permissions: {
      valid: {
        role_id: 1,
        permissions: {
          plans: { access: ['list', 'view', 'create'] },
          subscriptions: { access: ['list', 'view'] }
        }
      },
      invalid: {
        role_id: ''
      }
    }
  },

  // Export test data
  export: {
    valid: {
      format: 'csv',
      date_from: '2024-01-01',
      date_to: '2024-12-31',
      filters: { status: 'active' }
    },
    invalid: {
      format: 'invalid',
      date_from: 'invalid_date'
    }
  },

  // Refund test data
  refunds: {
    valid: {
      transaction_id: 'txn_123',
      amount: 29.99,
      reason: 'customer_request'
    },
    invalid: {
      transaction_id: '',
      amount: -10
    }
  },

  // Activity test data
  activities: {
    valid: {
      action: 'login',
      details: { ip: '192.168.1.1', user_agent: 'Test Agent' }
    }
  },

  // KPI test data
  kpis: {
    valid: {
      metric: 'subscription_count',
      period: 'monthly',
      filters: { plan_id: 1 }
    }
  },

  // Billing test data
  billings: {
    valid: {
      customer_id: 1,
      amount: 29.99,
      currency: 'SAR',
      due_date: '2024-12-31'
    }
  },

  // Transaction test data
  transactions: {
    valid: {
      amount: 29.99,
      currency: 'SAR',
      payment_method: 'card',
      card_id: 'card_123'
    }
  },

  // Local Authentication test data
  local: {
    register: {
      valid: {
        name: 'Test User',
        email: 'test@example.com',
        password: 'TestPass123!',
        confirmPassword: 'TestPass123!'
      }
    },
    login: {
      valid: {
        email: 'test@example.com',
        password: 'TestPass123!'
      }
    },
    refresh: {
      valid: {
        refreshToken: 'refresh_token_123'
      }
    },
    forgotPassword: {
      valid: {
        email: 'test@example.com'
      }
    },
    resetPassword: {
      valid: {
        token: 'reset_token_123',
        password: 'NewPass123!'
      }
    }
  },

  // Cron Jobs test data
  cronJobs: {
    valid: {
      name: 'Test Cron Job',
      schedule: '0 0 * * *',
      command: 'echo "test"'
    }
  },

  // Customer test data
  customers: {
    update: {
      valid: {
        name: 'Updated Customer Name',
        email: 'updated@example.com',
        phone: '+966501234567'
      }
    }
  },

  // Notification Settings test data
  notifications: {
    settings: {
      valid: {
        emailNotifications: true,
        smsNotifications: false,
        pushNotifications: true,
        marketingEmails: false
      }
    },
    preferences: {
      valid: {
        email_notifications: true,
        sms_notifications: false,
        push_notifications: true
      },
      invalid: {
        email_notifications: 'invalid'
      }
    }
  },

  // Activities test data
  activities: {
    valid: {
      type: 'login',
      description: 'User logged in',
      user_id: 1
    }
  },

  // Billings test data
  billings: {
    valid: {
      customer_id: 1,
      amount: 29.99,
      currency: 'SAR',
      due_date: '2024-12-31'
    }
  },

  // Refunds test data
  refunds: {
    create: {
      valid: {
        transaction_id: 1,
        amount: 29.99,
        reason: 'customer_request',
        description: 'Customer requested refund'
      }
    }
  },

  // Dynamically generated test data from collection
  collectionData: parser.generateTestData()
};