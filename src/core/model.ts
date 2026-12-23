/** Core document types shared by the art editor and book publisher. */
export type LayerKind = "text" | "image" | "shape" | "drawing" | "panel" | "primitive";

export interface Layer {
  id: string;
  type: LayerKind | (string & {});
  name: string;
  x: number;
  y: number;
  w: number;
  h: number;
  rotation?: number;
  skewX?: number;
  skewY?: number;
  opacity?: number;
  blur?: number;
  locked?: boolean;
  hidden?: boolean;
  text?: string;
  fontFamily?: string;
  fontSize?: number;
  bold?: boolean;
  italic?: boolean;
  align?: "left" | "center" | "right" | "justify";
  src?: string;
  fit?: "cover" | "contain" | "fill";
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  path?: string;
  [property: string]: unknown;
}

export interface PageSize {
  width: number;
  height: number;
  unit: "px" | "in" | "mm";
}

export interface BookMetadata {
  title?: string;
  author?: string;
  language?: string;
  description?: string;
  rights?: string;
  [property: string]: unknown;
}

export interface BookPage {
  id: string;
  name: string;
  background: string;
  layers: Layer[];
  [property: string]: unknown;
}

export interface BookDocument {
  title: string;
  pageSize: PageSize;
  pages: BookPage[];
  meta: BookMetadata;
  [property: string]: unknown;
}

export interface ProjectBackup {
  version: 1;
  exportedAt: string;
  book: BookDocument;
}
