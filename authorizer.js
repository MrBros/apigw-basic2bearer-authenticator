async function authorizeClientSecret(token, context) {
    const clientId = context["_config"].CLIENT_ID;
    const clientSecret = context["_config"].CLIENT_SECRET;
    const tokenURL = context["_config"].TOKEN_URL;
    const scope = context["_config"].SCOPE;

    let expiryInterval = 3600000;
    let expiry = new Date(Date.now() + expiryInterval);
    if (token.startsWith("Basic ")) {
        const username = atob(token.split(" ")[1]).split(":")[0];
        const password = atob(token.split(" ")[1]).split(":")[1];

        // Get the token to validate user
        const requestBody = new URLSearchParams({
            "grant_type": "password",
            "scope": scope,
            "username": username,
            "password": password
        }).toString();

        const response = await fetch(tokenURL, {
            method: "POST",
            headers: {
                "Authorization": "Basic " + btoa(`${clientId}:${clientSecret}`),
                "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8"
            },
            body: requestBody
        });

        const data = await response.json();

        if (!response.ok || !data.access_token) {
            return {
                "active": false,
                "wwwAuthenticate": "Basic realm=\"access.token.not.found\""
            }
        };

        const accessToken = data.access_token;
        expiryInterval = data.expires_in * 1000;
        expiry = new Date(Date.now() + expiryInterval);

        return {
            "active": true,
            "principal": "authfunction.oracle.com",
            "scope": [scope],
            "expiresAt": expiry.toISOString(),
            "context": {
                "authorization": `Bearer ${accessToken}`
            }
        };
    } else if (token.startsWith("Bearer ")) {
        return {
            "active": true,
            "principal": "authfunction.oracle.com",
            "scope": [scope],
            "expiresAt": expiry.toISOString(),
            "context": {
                "authorization": `Bearer ${token}`
            }
        };
    }

    return {
        "active": false,
        "wwwAuthenticate": "Basic realm=\"access.token.not.valid\""
    };

}

module.exports = {
    authorizeClientSecret: authorizeClientSecret
}

run = async function () {
    if (process.argv && process.argv[2]) {
        const testCTX = {
            "_config": {
                CLIENT_ID: "[TEST_CLIENT_ID]",
                CLIENT_SECRET: "[TEST_CLIENT_SECRET]",
                SCOPE: "[TEST_SCOPE]",
                TOKEN_URL: "[TEST_TOKEN_URL]"
            }
        }

        const input = JSON.parse(process.argv[2])
        let response = await authorizeClientSecret(input.data["basicAuthToken"], testCTX)
    }
}

run()