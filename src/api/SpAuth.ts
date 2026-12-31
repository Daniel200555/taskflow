
import type { AuthUser, SpIdentity, UserRole } from "../context/AuthContext";
import httpRequest from "../functions/httpRequest";
import type { SpQueryResult } from "../types/spFetchTypes";

const PERM_MANAGE_WEB = 31;

interface SpUserInfo {
    Id: number;
    Title: string;
    Email: string;
    LoginName: string;
    isSiteAdmin: boolean;
}

interface SpUserProfileProperty {
    Key: string;
    Value: string;
}

interface SpUserProfile {
    AccountName: string;
    DisplayName: string;
    Email: string | null;
    UserProfileProperties: {results: SpUserProfileProperty[]};
}

interface SpBasePermissions {
    High: number | string;
    Low: number | string;
}

export interface SpAuthResult {
    identity: SpIdentity;
    user: AuthUser;
}

function parseLoginName(loginName: string): string {
    const parts = loginName.split('|');
    return parts[parts.length - 1] ?? loginName;
}

function hasPermission(perms: SpBasePermissions, bit: number): boolean {
    const high = Number(perms.High) || 0;
    const low = Number(perms.Low) || 0;
    const idx = bit - 1;
    return idx < 32 ? (low & (1 << idx)) !== 0 : (high & (1 << (idx - 32))) !== 0;
}

async function resolveProfileNames(title: string): Promise<{firstName: string, lastName: string}> {
    const [fromTitle = '', ...restOfTitle] = title.split(' ');
    const fallback = { firstName: fromTitle, lastName: restOfTitle.join(' ')};

    try {
        const response = await httpRequest<SpQueryResult<SpUserProfile>>('/_api/SP.UserProfiles.PeopleManager/GetMyProperies/?$select=AccountName,DisplayName,Email,UserProfileProperties');
        const properties = response.d.UserProfileProperties?.results ?? [];
        const read = (key: string) => properties.find((property) => property.Key === key)?.Value?.trim() || '';
        return {
            firstName: read('FirstName') || fallback.firstName,
            lastName: read('LastName') || fallback.lastName,
        };
    } catch {
        return fallback;
    }
}

export async function resolveSpUser(): Promise<SpAuthResult | null> {
    try {
        const [meRes, permsRes] = await Promise.all([
            httpRequest<SpQueryResult<SpUserInfo>> ('/_api/web/currentuser?$select=Id,Title,Email,LoginName,IsSiteAdmin'),
            httpRequest<SpQueryResult<{EffectiveBasePermissions: SpBasePermissions}>> ('/_api/web/effectiveBasePermissions'),
        ])

        const me = meRes.d;
        const perms = permsRes.d.EffectiveBasePermissions;
        const {firstName, lastName} = await resolveProfileNames(me.Title);

        const identity: SpIdentity = {
            id: me.Id,
            name: me.Title,
            firstName,
            lastName,
            email: me.Email,
            loginHandle: parseLoginName(me.LoginName),
        }

    } catch {
        return null;
    }
}