import { TaskPriority, TaskStatus, type TaskLine } from "../types/task";

export function mapTask(row: Record<string, unknown>): TaskLine {
    const status = String(row.status).toLocaleLowerCase();
    const status_map: Record<string, TaskStatus> = {
        todo: TaskStatus.TODO,
        inprogress: TaskStatus.InProgress,
        done: TaskStatus.Done
    };
    const TASK_STATUS = status_map[status];
    const priority = String(row.priority).toLocaleLowerCase();
    const priority_map: Record<string, TaskPriority> = {
        low: TaskPriority.LOW,
        medium: TaskPriority.MEDIUM,
        high: TaskPriority.HIGH,
        critical: TaskPriority.CRITICAL
    };
    const TASK_PRIORITY = priority_map[priority];
    if (!TASK_PRIORITY || !TASK_STATUS) {
        throw new Error('Unknown task status or task priority')
    }

    return ({
        id: String(row.Id),
        project_id: String(row.Project_Id),
        title: String(row.Title),
        description: String(row.Description),
        status: TASK_STATUS,
        priority: TASK_PRIORITY,
        asssignedID: String(row.AsssignedID),
        startDate: new Date(String(row.startDate)),
        deadline: new Date(String(row.DeadLine)),
        dependencies: String(row.dependencies)[],
        label: String(row.label),
        createdAt: new Date(String(row.createdAt)),
        completedAt: new Date(String(row.completedAt))
    });
}