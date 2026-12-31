
export enum TaskStatus {
    TODO = "TODO",
    InProgress = "in_progress",
    Done = "DONE",
}

export enum TaskPriority {
    LOW = "LOW",
    MEDIUM = "MEDIUM",
    HIGH = "HIGH",
    CRITICAL = "CRITICAL",
}

export interface TaskLine{
    id: string;
    project_id: string;
    title: string;
    description: string;
    status: TaskStatus;
    priority: TaskPriority;
    asssignedID: string; //User Id
    startDate: Date;
    deadline: Date;
    dependencies: string[];
    label: string;
    createdAt: Date;
    completedAt: Date;
}

export interface Task{
    lines: TaskLine[];
}