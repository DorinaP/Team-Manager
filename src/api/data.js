import * as api from './api.js';

export const login = api.login;
export const register = api.register;
export const logout = api.logout;

export async function getAllTeams() {
    const teams = await api.get('/data/teams');
    const members = await getMembers(teams.map(t => t._id));
    teams.forEach(t => t.memberCount = members.filter(m => m.teamId == t._id).length);
    return teams;
}

export async function teamDetails(id) {
    return await api.get(`/data/teams/${id}`);
}

export async function createTeam(data) {
    const result = await api.post('/data/teams', data);
    const request = await memberRequest(result._id);
    await approveMembership(request._id);
    return result;
}

export async function updateTeam(id, data) {
    return await api.put(`/data/teams/${id}`, data);
}

export async function deleteTeam(id) {
    const memberships = await api.get(`/data/members?where=teamId%3D%22${id}%22`);
    await Promise.all(memberships.map(m => api.del(`/data/members/${m._id}`)));
    return await api.del(`/data/teams/${id}`);
}


export async function getAllMemberships(teamId) {
    return await api.get(`/data/members?where=teamId%3D%22${teamId}%22&load=user%3D_ownerId%3Ausers`);
}

export async function getMembers(teamIds) {
    const query = encodeURIComponent(`teamId IN ("${teamIds.join('", "')}") AND status="member"`);
    return await api.get(`/data/members?where=${query}`);
}

export async function memberRequest(teamId) {
    return await api.post('/data/members', {teamId});
}

export async function approveMembership(id) {
    return await api.put(`/data/members/${id}`, {status: 'member'});
}

export async function deleteMembership(id) {
    return await api.del(`/data/members/${id}`);
}

export async function getMyTeams(userId) {
    const teams = await api.get(`/data/members?where=_ownerId%3D%22${userId}%22%20AND%20status%3D%22member%22&load=team%3DteamId%3Ateams`);
    const members = await getMembers(teams.map(t => t.teamId));
    teams.forEach(t => t.memberCount = members.filter(m => m.teamId == t.teamId).length);
    return teams;
}