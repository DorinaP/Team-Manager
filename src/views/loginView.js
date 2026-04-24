import { login } from '../api/data.js';
import { html } from '../lib.js';


const loginTemplate = (onLogin, errMsg, errors) => html`
<section id="login">
    <article class="narrow">
        <header class="pad-med">
            <h1>Login</h1>
        </header>
        <form @submit=${onLogin} id="login-form" class="main-form pad-large">
            ${errMsg ? html ` <div class="error">${errMsg}</div>` : null} 
            <label>E-mail: <input class=${"form-control" + (errors.email ? ' is-invalid' : '')} type="text" name="email"></label>
            <label>Password: <input class=${"form-control" + (errors.password ? ' is-invalid' : '')} type="password" name="password"></label>
            <input class="action cta" type="submit" value="Sign In">
        </form>
        <footer class="pad-small">Don't have an account? <a href="/register" class="invert">Sign up here</a>
        </footer>
    </article>
</section>
`;

export function showLogin(ctx) {
    update(null, {});

    function update(errMsg, errors) {
        ctx.render(loginTemplate(onLogin, errMsg, errors));
    }

    async function onLogin(e) {
        e.preventDefault();

        let formData = new FormData(e.target);
        let email = formData.get('email').trim();
        let password = formData.get('password').trim();
        
        try {
            if(!email || !password) {
                throw {
                    error: new Error('All fields are required!'),
                    errors: {
                        email: email == '',
                        password: password == '',
                    }
                }
            }

            await login({email, password}); 
            e.target.reset();
            ctx.updateNav();
            ctx.page.redirect('/myTeams'); 

        }catch(err) {
            let message = err.message || err.error.message;
            update(message, err.errors || {});
        }
    }
}