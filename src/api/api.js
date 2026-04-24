import { clearUserData, getUserData, setUserData } from "../utils.js"

let baseUrl = `http://localhost:3030`;

export async function request(url, method, data) {
    let userData = getUserData();

    let options = {
        method,
        headers: {}
    }

    if(data != undefined) {
        options.headers['Content-Type'] = "application/json";
        options.body = JSON.stringify(data);
    }

    if(userData != null) {
        options.headers['X-Authorization'] = userData.token;
    }

    try{
        let res = await fetch(baseUrl + url, options);


        if(!res.ok) {
            
            if(res.status == 403) {
                clearUserData();
                return
            }

            let err = await res.json();
            throw new Error(err.message);
        }

        if(res.status == 204) {
            return res;
        }else {
            return res.json(); 
        }

    }catch(err) {
        throw err;
    }
    
}

export async function get(url) {
    return request(url, 'get');
}

export async function post(url, data) {
    return request(url, 'post', data);
}

export async function put(url, data) {
    return request(url, 'put', data);
}

export async function del(url) {
    return request(url, 'delete');
}

export async function register(data) {
    let result = await post('/users/register', data);
    setUserData(result);
}

export async function login(data) {
    let result = await post('/users/login', data);
    setUserData(result);
}

export async function logout() {
    await get('/users/logout');
    clearUserData();
}