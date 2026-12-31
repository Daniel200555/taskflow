
export enum ProjectStatus {
    Planning = "planning",
    Active = "acitve",
    On_Hold = "on_hold",
    Completed = "completed",
}

export interface ProjectLine{
    id: string;
    name: string;
    description: string;
    color: string;
    startDate: Date;
    deadline: Date;
    status: ProjectStatus;
    createdAt: Date;
}

export interface Projects{
    lines: ProjectLine[]
}

export interface CreateProject {
    name: string;
    description: string;
    status: ProjectStatus;
}

export interface UpdateStatusProject {
    status: ProjectStatus;
}

export interface UpdateNameProject {
    name: string;
}

export interface UpdateDescriptionProject {
    description: string;
}