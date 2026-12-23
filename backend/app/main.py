"""Optional API for StoryForge development and future hosted services.

The browser editor does not depend on this API; GitHub Pages can host the PWA alone.
"""
from typing import Any

from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="StoryForge Studio API", version="0.1.0")


class ProjectPayload(BaseModel):
    project: dict[str, Any]


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok", "service": "storyforge-api"}


@app.post("/projects/validate")
def validate_project(payload: ProjectPayload) -> dict[str, Any]:
    project = payload.project
    issues: list[dict[str, str]] = []
    pages = project.get("pages")

    if not isinstance(pages, list) or not pages:
        issues.append({
            "path": "pages",
            "severity": "error",
            "message": "A book must contain at least one page.",
        })
        pages = []

    for page_index, page in enumerate(pages):
        page_path = f"pages[{page_index}]"
        if not isinstance(page, dict):
            issues.append({
                "path": page_path,
                "severity": "error",
                "message": "Page data must be an object.",
            })
            continue
        layers = page.get("layers")
        if not isinstance(layers, list):
            issues.append({
                "path": f"{page_path}.layers",
                "severity": "error",
                "message": "Page layers must be an array.",
            })
            continue
        for layer_index, layer in enumerate(layers):
            layer_path = f"{page_path}.layers[{layer_index}]"
            if not isinstance(layer, dict):
                issues.append({
                    "path": layer_path,
                    "severity": "error",
                    "message": "Layer data must be an object.",
                })
                continue
            for key in ("x", "y", "w", "h"):
                value = layer.get(key)
                if not isinstance(value, (int, float)) or isinstance(value, bool):
                    issues.append({
                        "path": f"{layer_path}.{key}",
                        "severity": "error",
                        "message": f"Layer {key} must be numeric.",
                    })
            if not isinstance(layer.get("id"), str) or not isinstance(layer.get("type"), str):
                issues.append({
                    "path": layer_path,
                    "severity": "error",
                    "message": "Every layer needs a string id and type.",
                })

    return {"valid": not any(item["severity"] == "error" for item in issues), "issues": issues}
