/**
 * Empty media slots (a walkthrough video or diagram you haven't added yet) are shown as placeholders while you develop,
 * and hidden in production so visitors never see "coming soon". Set NEXT_PUBLIC_SHOW_PLACEHOLDERS=true to show them on a preview deploy.
 */
export const SHOW_PLACEHOLDERS = process.env.NODE_ENV !== 'production' || process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS === 'true'
export const IS_DEV = process.env.NODE_ENV !== 'production'
