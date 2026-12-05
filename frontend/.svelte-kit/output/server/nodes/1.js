

export const index = 1;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/fallbacks/error.svelte.js')).default;
export const imports = ["_app/immutable/nodes/1.7HIfaJq5.js","_app/immutable/chunks/BVClbZ3Q.js","_app/immutable/chunks/CV6jclPt.js","_app/immutable/chunks/BXy2MlJL.js"];
export const stylesheets = [];
export const fonts = [];
