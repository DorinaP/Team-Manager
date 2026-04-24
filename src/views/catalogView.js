import { getAllTeams } from '../api/data.js';
import { html, until } from '../lib.js';
import { getUserData } from '../utils.js';

const catalogTemplate = (userData, allTeams) => html`
<section id="browse">
    <article class="pad-med">
        <h1>Team Browser</h1>
    </article>
    ${userData 
        ? html`
        <article class="layout narrow">
            <div class="pad-small"><a href="/create" class="action cta">Create Team</a></div>
        </article>            
    ` : null}
        ${allTeams.map(itemTemplate)}
</section>
`;

const itemTemplate = (team) => html`
<article class="layout">
<img src=${team.logoUrl} class="team-logo left-col">
<div class="tm-preview">
    <h2>${team.name}</h2>
    <p>${team.description}</p>
    <span class="details">${team.memberCount} Members</span>
    <div><a href=${`/details/${team._id}`} class="action">See details</a></div>
</div>
</article>
`;

export async function showCatalog(ctx) {
    let userData = getUserData();
    let allTeams = await getAllTeams();
    ctx.render(catalogTemplate(userData, allTeams));
}