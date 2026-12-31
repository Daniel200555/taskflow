import type { IBackend } from "./IBackend";
import { SharePointBackend } from "./SharePointBackend";

export const backend: IBackend = SharePointBackend;