import type { Product } from '../types'

// Where product facts could come from. Today everything is typed by hand in src/data/products.ts.
export interface ProductDataProvider {
  name: string
  enabled: boolean
  // Runs at build time only (never in the browser). Credentials would be build environment variables, never committed.
  fetchByAsin?: (asins: string[]) => Promise<Partial<Product>[]>
}
export const manualProvider: ProductDataProvider = { name: 'manual', enabled: true }
// Placeholder for a future Amazon Creators API integration. Not implemented and not called anywhere.
// Eligibility has not been confirmed. Read the official docs before building it:
// https://affiliate-program.amazon.com/creatorsapi/docs/
export const amazonCreatorsProvider: ProductDataProvider = { name: 'amazon-creators-api', enabled: false }
