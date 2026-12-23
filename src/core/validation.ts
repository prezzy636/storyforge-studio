import type { BookDocument, BookPage, Layer } from "./model";

export interface ValidationIssue {
  path: string;
  message: string;
  severity: "error" | "warning";
}

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/** Validate imported project data before it enters the editor. */
export function validateBook(input: unknown): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  if (!isObject(input)) {
    return [{ path: "$", message: "Project must be a JSON object.", severity: "error" }];
  }

  if (!Array.isArray(input.pages) || input.pages.length === 0) {
    issues.push({ path: "pages", message: "A book must contain at least one page.", severity: "error" });
  } else {
    input.pages.forEach((candidate: unknown, pageIndex: number) => {
      const path = `pages[${pageIndex}]`;
      if (!isObject(candidate)) {
        issues.push({ path, message: "Page data must be an object.", severity: "error" });
        return;
      }
      if (!Array.isArray(candidate.layers)) {
        issues.push({ path: `${path}.layers`, message: "Page layers must be an array.", severity: "error" });
        return;
      }
      candidate.layers.forEach((layer: unknown, layerIndex: number) => {
        const layerPath = `${path}.layers[${layerIndex}]`;
        if (!isObject(layer)) {
          issues.push({ path: layerPath, message: "Layer data must be an object.", severity: "error" });
          return;
        }
        for (const key of ["x", "y", "w", "h"] as const) {
          if (typeof layer[key] !== "number" || !Number.isFinite(layer[key])) {
            issues.push({ path: `${layerPath}.${key}`, message: `Layer ${key} must be a finite number.`, severity: "error" });
          }
        }
        if (typeof layer.id !== "string" || typeof layer.type !== "string") {
          issues.push({ path: layerPath, message: "Every layer needs a string id and type.", severity: "error" });
        }
      });
    });
  }

  if (input.pageSize !== undefined && !isObject(input.pageSize)) {
    issues.push({ path: "pageSize", message: "Page size must be an object.", severity: "error" });
  }

  return issues;
}

export function isValidBook(input: unknown): input is BookDocument {
  return validateBook(input).every((issue) => issue.severity !== "error");
}

/** Small helper for code that needs a typed page/layer after validation. */
export function getPageLayers(page: BookPage): Layer[] {
  return page.layers;
}
