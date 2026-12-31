
export enum UserRole {
    DEVELOPER = "developer",
    PROJECT_MANAGER = "project_manager",
    ADMIN = "admin",
    VIEWER = "viewer",
}

export interface UserLine {
    id: string;
    name: string;
    avatar: string;
    role: UserRole;
}

export interface User {
    lines: UserLine[];
}