import { describe, expect, it } from 'vitest'
import { firebaseConfig } from './config'

describe('firebaseConfig', () => {
  const valid = {
    VITE_FIREBASE_API_KEY: 'example',
    VITE_FIREBASE_AUTH_DOMAIN: 'example.test',
    VITE_FIREBASE_PROJECT_ID: 'demo-lifeos',
    VITE_FIREBASE_APP_ID: 'example',
  }

  it('accepts a complete configuration', () => {
    expect(firebaseConfig(valid)).toEqual({ apiKey: 'example', authDomain: 'example.test', projectId: 'demo-lifeos', appId: 'example' })
  })

  it('rejects missing and blank configuration values', () => {
    for (const key of Object.keys(valid)) {
      expect(firebaseConfig({ ...valid, [key]: '' })).toBeNull()
      expect(firebaseConfig({ ...valid, [key]: '   ' })).toBeNull()
      expect(firebaseConfig({ ...valid, [key]: undefined })).toBeNull()
    }
  })
})
