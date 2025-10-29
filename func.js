const fdk = require('@fnproject/fdk');
const authorizer = require('./authorizer.js');

fdk.handle(async function (input, ctx) {

    const token = input.data["basicAuthToken"];
    if (!input || !input.type || !token) {
        const x = {
            "active": false,
            "wwwAuthenticate": "Basic realm=\"provide.a.valid.token\""
        }
        return x
    }

    const response = await authorizer.authorizeClientSecret(token, ctx);
    
    ctx._headers["Authorization"] = [`Bearer ${response.context?.authorization}`];

    // console.log(`Authorizer Function is returned with response ${JSON.stringify(response)}`);

    return response;
})