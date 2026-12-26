/// <reference types="vite/client" />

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
