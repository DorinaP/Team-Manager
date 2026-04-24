import { getUserData } from "./utils.js";
import { page, render } from "./lib.js";
import { logout } from "./api/data.js";
import { showHome } from "./views/homeView.js";
import { showRegister } from "./views/registerView.js";
import { showLogin } from "./views/loginView.js";
import { showCatalog } from "./views/catalogView.js";
import { showDetails } from "./views/detailsView.js";
import { showCreate } from "./views/createView.js";
import { showEdit } from "./views/editView.js";
import { showMyTeams } from "./views/myTeamsView.js";


let root = document.querySelector('main');
document.querySelector('#logout').addEventListener('click', onLogout);

page(extendContext);
page('/', showHome);
page('/index.html', showHome);
page('/register', showRegister);
page('/login', showLogin);
page('/catalog', showCatalog);
page('/details/:id', showDetails);
page('/create', showCreate);
page('/edit/:id', showEdit);
page('/myTeams', showMyTeams);

page.start();


function extendContext(ctx, next) {
    ctx.render = (content) => render(content, root);
    ctx.updateNav = updateNav;
    next();
}

updateNav();
function updateNav() {
    let userData = getUserData();

    if(userData != null) {
        [...document.querySelectorAll('#guest')].forEach(x => x.style.display = 'none');
        [...document.querySelectorAll('#user')].forEach(x => x.style.display = 'inline');
    }else {
        [...document.querySelectorAll('#guest')].forEach(x => x.style.display = 'inline');
        [...document.querySelectorAll('#user')].forEach(x => x.style.display = 'none');
    }
}

async function onLogout() {
    await logout();
    updateNav();
    page.redirect('/');
}