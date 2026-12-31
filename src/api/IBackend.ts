import type { CreateProject, ProjectLine, Projects, UpdateDescriptionProject, UpdateNameProject, UpdateStatusProject } from "../types/project";
import type { TaskLine } from "../types/task";
import type { User } from "../types/user";

export interface RequesterDetails {
    fullName: string;
    personalNumber: string;
    requestingUnitId: number | null;
    rank: string;
    phoneNumber: string; 
}

export interface IBackend {
    getProjects(): Promise<Projects>;
    getProjectById(id: string): Promise<ProjectLine | null>;
    createProject(project: CreateProject): Promise<ProjectLine>;
    updateStatusProject(project_id: string, project: UpdateStatusProject): Promise<ProjectLine>;
    updateNameProject(project_id: string, project: UpdateNameProject): Promise<ProjectLine>;
    updateDescriptionProject(project_id: string, project: UpdateDescriptionProject): Promise<ProjectLine>;
    deleteProject(id: string): Promise<void>;

    getTasks(project_id: string): Promise<TaskLine>;

    getUsers(): Promise<User>;
}