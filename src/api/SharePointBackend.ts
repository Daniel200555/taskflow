
import type { IBackend } from "./IBackend";
import { type Projects, type ProjectLine, type UpdateDescriptionProject, type UpdateNameProject, type UpdateStatusProject, type CreateProject } from "../types/project";
import type { TaskLine  } from "../types/task";
import type { User } from "../types/user";
import httpRequest from "../functions/httpRequest";
import { mapProject, mapProjects } from "../functions/getProject";
import { mapTask } from "../functions/getTask";

const LIST_PRODUCT = 'Product';
const LIST_TASK = 'Task';
const LIST_USER = "User";

export interface SharePointListResponse {
    d: {
        result: Record<string, unknown>[];
    }
}

export interface SharePointSingleResponse {
    d: Record<string, unknown>;
}

export const SharePointBackend: IBackend = {
    async getProjects (): Promise<Projects> {
        const response = await httpRequest<SharePointListResponse>(``);
        const result = mapProjects(response.d.result);
        console.log(`A result of request for getProjects is -> \n${result}`)
        return result
    },
    async getProjectById(id: string): Promise<ProjectLine | null> {
        const response = await httpRequest<SharePointSingleResponse>(`${LIST_PRODUCT}${id}`);
        const result =  mapProject(response.d);
        console.log(`A result of request for getProject by id is -> \n${result}`)
        return result;
    },
    async createProject(project: CreateProject): Promise<ProjectLine> {
        throw new Error("Function not implemented.");
    },
    async updateStatusProject(project_id: string, project: UpdateStatusProject): Promise<ProjectLine> {
        throw new Error("Function not implemented.");
    },
    async updateNameProject(project_id: string, project: UpdateNameProject): Promise<ProjectLine> {
        throw new Error("Function not implemented.");
    },
    async updateDescriptionProject(project_id: string, project: UpdateDescriptionProject): Promise<ProjectLine> {
        throw new Error("Function not implemented.");
    },
    async deleteProject(id: string): Promise<void> {
        throw new Error("Function not implemented.");
    },
    async getTasks(project_id: string): Promise<TaskLine> {
        const response = await httpRequest<SharePointSingleResponse>(`${project_id}`)
        const result = mapTask(response.d);
        return result;
    },
    async getUsers(): Promise<User> {
        throw new Error("Function not implemented.");
    }
}