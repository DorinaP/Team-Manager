import { createTeam } from '../api/data.js';
import { html } from '../lib.js';

const createTemplate = (onCreate, errMsg, errors) => html`
<section id="create">
    <article class="narrow">
        <header class="pad-med">
            <h1>New Team</h1>
        </header>
        <form @submit=${onCreate} id="create-form" class="main-form pad-large">
            ${errMsg ? html`<div class="error">${errMsg}</div>` : null}
            <label>Team name: <input class=${"form-control" + (errors.name ? ' is-invalid' : '')} type="text" name="name"></label>
            <label>Logo URL: <input class=${"form-control" + (errors.logoUrl ? ' is-invalid' : '')} type="text" name="logoUrl"></label>
            <label>Description: <textarea class=${"form-control" + (errors.description ? ' is-invalid' : '')} name="description"></textarea></label>
            <input class="action cta" type="submit" value="Create Team">
        </form>
    </article>
</section>
`;

export function showCreate(ctx) {
    update(null, {});

    function update(errMsg, errors) {
        ctx.render(createTemplate(onCreate, errMsg, errors));
    }
    
    async function onCreate(e) {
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

            let team = await createTeam(data);
            e.target.reset();
            ctx.page.redirect(`/details/${team._id}`); 

        }catch(err) {
            const message = err.message || err.error.message;
            update(message, err.errors || {});
        }
    }
}