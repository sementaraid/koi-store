import { loadEnv } from '@medusajs/framework/utils'
import { withMercur } from '@mercurjs/core'
import fs from 'fs'
import path from 'path'

loadEnv(process.env.NODE_ENV || 'development', process.cwd())

const dashboardAppDir = (name: string) => {
  const bundled = path.join(__dirname, 'dashboards', name)
  return fs.existsSync(bundled) ? bundled : path.join(__dirname, `../../apps/${name}`)
}

const redisUrl = process.env.REDIS_URL

const redisModules = redisUrl
  ? [
      {
        resolve: '@medusajs/medusa/event-bus-redis',
        options: { redisUrl },
      },
      {
        resolve: '@medusajs/medusa/workflow-engine-redis',
        options: { redis: { redisUrl } },
      },
      {
        resolve: '@medusajs/medusa/caching',
        options: {
          providers: [
            {
              resolve: '@medusajs/medusa/caching-redis',
              id: 'caching-redis',
              is_default: true,
              options: { redisUrl },
            },
          ],
        },
      },
      {
        resolve: '@medusajs/medusa/locking',
        options: {
          providers: [
            {
              resolve: '@medusajs/medusa/locking-redis',
              id: 'locking-redis',
              is_default: true,
              options: { redisUrl },
            },
          ],
        },
      },
    ]
  : []

module.exports = withMercur({
  projectConfig: {
    databaseUrl: process.env.DATABASE_URL,
    redisUrl,
    http: {
      storeCors: process.env.STORE_CORS!,
      adminCors: process.env.ADMIN_CORS!,
      vendorCors: process.env.VENDOR_CORS!,
      authCors: process.env.AUTH_CORS!,
      jwtSecret: process.env.JWT_SECRET || "supersecret",
      cookieSecret: process.env.COOKIE_SECRET || "supersecret",
    }
  },
  featureFlags: {
    seller_registration: true
  },
  modules: [
    ...redisModules,
    {
      resolve: '@mercurjs/core/modules/admin-ui',
      options: {
        appDir: dashboardAppDir('admin'),
        path: '/dashboard',
      }
    },
    {
      resolve: '@mercurjs/core/modules/vendor-ui',
      options: {
        appDir: dashboardAppDir('vendor'),
        path: '/seller',
      }
    },
    {
      resolve: './src/modules/wallet',
    },

    {
      resolve: './src/modules/platform-settings',
    },

    {
      resolve: './src/modules/auction',
    },

    {
      resolve: './src/modules/pii-audit',
    },

    {
      resolve: './src/modules/moderation',
    },

    {
      resolve: './src/modules/payout',
    },

    {
      resolve: '@mercurjs/core/modules/custom-fields',
      options: {
        customFields: {
          Seller: {
            ktp_photo_key: { type: 'string', nullable: true },
            ktp_nik: { type: 'string', nullable: true },
            farm_photo_urls: { type: 'array', nullable: true },
          },
        },
      },
    },

    ...(process.env.SMTP_HOST ? [{
      resolve: '@medusajs/medusa/notification',
      options: {
        providers: [
          {
            resolve: './src/modules/smtp-notification',
            id: 'smtp',
            options: {
              channels: ['email'],
              host: process.env.SMTP_HOST,
              port: Number(process.env.SMTP_PORT || 1025),
              secure: process.env.SMTP_SECURE === 'true',
              user: process.env.SMTP_USER || undefined,
              pass: process.env.SMTP_PASS || undefined,
              from: process.env.SMTP_FROM,
            },
          },
        ],
      },
    }] : []),

    {
      resolve: '@medusajs/medusa/file',
      options: {
        providers: [
          {
            resolve: '@medusajs/medusa/file-local',
            id: 'local',
            options: {
              backend_url: process.env.FILE_BACKEND_URL || 'http://localhost:9000/static',
              private_upload_dir: path.join(process.cwd(), 'private-uploads'),
            },
          },
        ],
      },
    },
  ],
})
