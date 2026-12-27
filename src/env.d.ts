/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_OPERON_KEY?: string;
  readonly OPERON_CONTENT_ORIGIN: string;
}

declare module "@morph-css/kit/css" {
  const content: string;
  export default content;
}

declare module "*.md" {
  const page: import("#/modules/docs/markdown").CompiledDoc;
  export default page;
}

declare module "virtual:morphcss.css" {
  const content: string;
  export default content;
}
