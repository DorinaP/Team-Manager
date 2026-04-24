import { getAllMemberships, memberRequest, teamDetails, approveMembership, deleteMembership, deleteTeam } from '../api/data.js';
import { html, until } from '../lib.js';
import { getUserData } from '../utils.js';


const detailsTemplate = (curTeam, isOwner, allMembers, allPending, userId, createControls) => html`
<section id="details">
    <article class="layout">
        <img src='${curTeam.logoUrl}' class="team-logo left-col">
        <div class="tm-preview">
            <h2>${curTeam.name}</h2>
            <p>${curTeam.description}</p>
            <span class="details">${allMembers.length} Members</span>
                <div>
                    ${createControls()}
                </div>
        </div>
        <div class="pad-large">
            <h3>Members</h3>
            <ul class="tm-members">
                ${allMembers.map(obj => membersTemplate(obj, isOwner, userId))}
            </ul>
        </div>
        ${isOwner
            ? html`
                <div class="pad-large">
                    <h3>Membership Requests</h3>
                    <ul class="tm-members">
                        ${allPending.map(pendingMembersTemplate)}
                    </ul>
                </div>
            ` : null}
    </article>
</section>
`;

const pendingMembersTemplate = (obj) => html`
    <li>
        ${obj.user.username}
        <a @click=${obj.approve} href="javascript:void(0)" class="tm-control action">Approve</a>
        <a @click=${obj.decline} href="javascript:void(0)" class="tm-control action">Decline</a>
    </li>
`;

const membersTemplate = (obj, isOwner, userId) => html`
    <li>
        ${obj.user.username}
        ${isOwner ? html`
            ${obj.user._id == userId 
                ? null
                : html`
                    <a @click=${obj.decline} href="javascript:void(0)" class="tm-control action">Remove from team</a>` 
            }
            `
            : null}
    </li> 
`;

export async function showDetails(ctx) {
    
    let userId = getUserData()?.id;
    let teamId = ctx.params.id;
    let curTeam = await teamDetails(teamId);
    let isOwner = userId == curTeam._ownerId;
    
    update();
    
    async function update() {

        let allMembership = await getAllMemberships(teamId);
        allMembership.forEach(obj => {
            obj.approve = () => approveRequest(obj._id);
            obj.decline = () => cancelRequest(obj._id);
        })


        let userMembership = allMembership.find(obj => userId == obj._ownerId );
        let allMembers = allMembership.filter(obj => obj.status == 'member')
        let allPending = allMembership.filter(obj => obj.status == 'pending')  
        
        ctx.render(detailsTemplate(curTeam, isOwner, allMembers, allPending, userId, createControls));

        function createControls() {
            if(userId != null) {
                if(isOwner) {
                    return html` <a href="/edit/${curTeam._id}" class="action">Edit team</a>
                                 <a @click=${onDelete} href="javascript:void(0)" class="action">Delete team</a>` 
                }else if(userMembership && userMembership.status == 'member') {
                    return html`
                            <a @click=${() => cancelRequest(userMembership._id)} href="javascript:void(0)" class="action invert">Leave team</a>` 
                }else if(userMembership && userMembership.status == 'pending') {
                    return html`
                            Membership pending. <a @click=${() => cancelRequest(userMembership._id)} href="javascript:void(0)">Cancel request</a> ` 
                }else {
                    return html`
                            <a @click=${joinRequest} href="javascript:void(0)" class="action">Join team</a>`
                }
            }else {
                return '';
            }
        }

    }
    async function joinRequest() {
        await memberRequest(teamId);
        update();
    }

    async function cancelRequest(id) {
        await deleteMembership(id);
        update();
    }

    async function approveRequest(id) {
        await approveMembership(id);
        update();
    }

    async function onDelete() {
        const choice = confirm('Are you sure you want to delete this item?');
        if(choice) {
            await deleteTeam(teamId);
            ctx.page.redirect('/catalog');
        }
    }
}

