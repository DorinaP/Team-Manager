import { teamDetails, updateTeam } from '../api/data.js';
import { html, until } from '../lib.js';


const editTemplate = (detailsPromise) => html`
<section id="edit">
    <article class="narrow">
        <header class="pad-med">
            <h1>Edit Team</h1>
        </header>
        ${until(detailsPromise, html`<p>Loading &hellip;</p>`)}
        
    </article>
</section>
`;

const formTemplate = (curTeam, onEdit, errMsg, errors) => html`
    <form @submit=${onEdit} id="edit-form" class="main-form pad-large">
        ${errMsg ? html`<div class="error">${errMsg}</div>` : null}
        <label>Team name: <input class=${"form-control" + (errors.name ? ' is-invalid' : '')} type="text" name="name" .value=${curTeam.name}></label>
        <label>Logo URL: <input class=${"form-control" + (errors.logoUrl ? ' is-invalid' : '')} type="text" name="logoUrl" .value=${curTeam.logoUrl}></label>
        <label>Description: <textarea class=${"form-control" + (errors.description ? ' is-invalid' : '')} name="description" .value=${curTeam.description}></textarea></label>
        <input class="action cta" type="submit" value="Save Changes">
    </form>
`;

export async function showEdit(ctx) {
    let teamId = ctx.params.id;
    let detailsPromise = teamDetails(teamId);

    update(detailsPromise, null, {});

    function update(detailsPromise, errMsg, errors) {
        ctx.render(editTemplate(loadTeam(detailsPromise, errMsg, errors)));   
    }

    async function loadTeam(detailsPromise, errMsg, errors) {
        const curTeam = await detailsPromise;
        return formTemplate(curTeam, onEdit, errMsg, errors);
    }
    
    async function onEdit(e) {
        e.preventDefault();

        let formData = [...(new FormData(e.target)).entries()];
        let data = formData.reduce((a, [k, v]) => Object.assign(a, {[k]: v.trim()}), {});

        const missing = formData.filter(([k, v]) => k != 'material' && v.trim() == '');

        try {
            if(missing.length > 0) {
                const errors = missing.reduce((a, [k]) => Object.assign(a, {[k]: true}), {});
                throw {
                    error: new Error('All fields are required!'),
                    errors
                }
            }

            let team = await updateTeam(teamId, data);
            e.target.reset();
            ctx.page.redirect(`/details/${team._id}`); 

        }catch(err) {
            const message = err.message || err.errors.message;
            update(data, message, err.errors || {});
        }
    }
}