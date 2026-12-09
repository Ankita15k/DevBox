/**
 * @typedef {"active" | "draft" | "deprecated"} ToolStatus
 *
 * @typedef {Object} DevBoxTool
 * @property {string} id
 * @property {string} name
 * @property {string} description
 * @property {string} category
 * @property {string[]} tags
 * @property {string} path
 * @property {string} icon
 * @property {unknown} component
 * @property {boolean} isPublic
 * @property {ToolStatus} [status]
 */

export const TOOL_STATUSES = ["active", "draft", "deprecated"];
