import { indexable } from './seo'

export const gtmId = 'GTM-TWSQC9MZ'
// The GA4 property inside that container; switched off when only marketing cookies are accepted.
export const gaMeasurementId = 'G-5T2QVL8Z6V'

// Analytics runs on the production site only, so preview and local builds never send data to Google.
// Set PUBLIC_ANALYTICS=true to test the consent banner locally or on a preview build.
export const analyticsEnabled = indexable || import.meta.env.PUBLIC_ANALYTICS === 'true'

// Bump when the cookie use changes in a way visitors must agree to again: stored choices become invalid.
// 2: marketing cookies (Meta Pixel) added.
export const consentVersion = 2
// The Belgian DPA expects consent to be asked again periodically; six months is the common practice.
export const consentMaxAgeDays = 182
