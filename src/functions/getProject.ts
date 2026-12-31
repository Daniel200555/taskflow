
import { ProjectStatus, type ProjectLine, type Projects } from "../types/project";

export function mapProject(row: Record<string, unknown>): ProjectLine{
    const status = String(row.ProjectStatus).toLowerCase();
    const statusMap: Record<string, ProjectStatus> = {
        planning: ProjectStatus.Planning,
        active: ProjectStatus.Active,
        on_hold: ProjectStatus.On_Hold,
        completed: ProjectStatus.Completed
    };
    const projectStatus = statusMap[status];
    if (!projectStatus) {
        throw new Error('Unknown project status: ${status}');
    }
    return ({
        id: String(row.Id),
        name: String(row.Name),
        description: String(row.Desctiption ?? ""),
        color: String(row.Color),
        startDate: new Date(String(row.StartDate)),
        deadline: new Date(String(row.DeadLine)),
        status: projectStatus,
        createdAt: new Date(String(row.CreatedAt))
    } satisfies ProjectLine)
}

export function mapProjects(row: Record<string, unknown>[]): Projects{
    return ({
        lines: row.map(mapProject)
    } satisfies Projects)
}