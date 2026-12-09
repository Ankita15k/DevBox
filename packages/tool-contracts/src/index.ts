export type ToolStatus = "active" | "draft" | "deprecated";

/**
 * Shared contract every DevBox modular utility must implement.
 * Aligned with SRS Section 6 (Standard Tool Interface).
 */
export interface DevBoxTool<TComponent = unknown> {
  id: string;
  name: string;
  description: string;
  category: string;
  tags: string[];
  path: string;
  icon: string;
  component: TComponent;
  isPublic: boolean;
  status?: ToolStatus;
}

export type ToolMetadata = Omit<DevBoxTool, "component">;
