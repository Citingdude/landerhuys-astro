// Production builds are indexable by default. Set PUBLIC_INDEXABLE=false for staging or preview builds.
export const indexable = import.meta.env.PROD && import.meta.env.PUBLIC_INDEXABLE !== 'false'
