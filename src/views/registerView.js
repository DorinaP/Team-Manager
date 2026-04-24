import { register } from '../api/data.js';
import { html } from '../lib.js';


const registerTemplate = (onRegister, errMsg, errors) => html`
<section id="register">
    <article class="narrow">
        <header class="pad-med">
            <h1>Register</h1>
        </header>
        <form @submit=${onRegister} id="register-form" class="main-form pad-large">
            ${errMsg ? html` <div class="error">${errMsg}</div> `: null}
            <label>E-mail: <input class=${"form-control" + (errors.email ? ' is-invalid' : '')} type="text" name="email"></label>
            <label>Username: <input class=${"form-control" + (errors.username ? ' is-invalid' : '')} type="text" name="username"></label>
            <label>Password: <input class=${"form-control" + (errors.password ? ' is-invalid' : '')} type="password" name="password"></label>
            <label>Repeat: <input class=${"form-control" + (errors.repass ? ' is-invalid' : '')} type="password" name="repass"></label>
            <input class="action cta" type="submit" value="Create Account">
        </form>
    </article>
</section>
`;

export function showRegister(ctx) {
    update(null, {});

    function update(errMsg, errors) {
        ctx.render(registerTemplate(onRegister, errMsg, errors));
    }
    
    async function onRegister(e) {
        e.preventDefault();

        let formData = new FormData(e.target);
        let email = formData.get('email').trim();
        let username = formData.get('username').trim();
        let password = formData.get('password').trim();
        let repass = formData.get('repass').trim();

       try{

            if(email == '' || username == '' || password == '' || repass == '') {
                throw {
                    error: new Error('All fields are required!'),
                    errors: {
                        email: email == '',
                        username: username == '',
                        password: password == '',
                        repass: repass == ''
                    }
                }
            };

            if(password != repass) {
                throw {
                    error: new Error('Passwords do not match!'),
                    errors: {
                        password: true,
                        repass: true
                    }
                }
            };

            await register({email, username, password});
            e.target.reset();
            ctx.updateNav();
            ctx.page.redirect('/myTeams');

        }catch(err) {
            let message = err.message || err.error.message;
            update(message, err.errors || {});
        }

    }
}

