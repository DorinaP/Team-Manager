import { getMyTeams } from '../api/data.js';
import { html } from '../lib.js';
import { getUserData } from '../utils.js';


const myTeamsTemplate = (myMemberships) => html`
<section id="my-teams">
    <article class="pad-med">
        <h1>My Teams</h1>
    </article>

    <article class="layout narrow">
    ${myMemberships.length == 0 ? html `
        <div class="pad-med">
            <p>You are not a member of any team yet.</p>
            <p><a href="/catalog">Browse all teams</a> to join one, or use the button bellow to cerate your own
                team.</p>
        </div>` : null}
        <div class="pad-small"><a href="/create" class="action cta">Create Team</a></div>           
    </article>

    ${myMemberships.map(teamTemplate)}

</section>
`;

const teamTemplate = (team) => html`
<article class="layout">
    <img src=${team.team.logoUrl} class="team-logo left-col">
    <div class="tm-preview">
        <h2>${team.team.name}</h2>
        <p>${team.team.description}</p>
        <span class="details">${team.memberCount} Members</span>
        <div><a href="/details/${team.teamId}" class="action">See details</a></div>
    </div>
</article>
`

export async function showMyTeams(ctx) {
    let userId = getUserData()?.id;
    
    let myMemberships = await getMyTeams(userId);

    ctx.render(myTeamsTemplate(myMemberships));

}
