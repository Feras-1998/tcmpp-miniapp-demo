"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = login;
exports.getMe = getMe;
const request_1 = require("../utils/request");
/** POST /auth/login. Returns the user plus an access token. */
function login(username, password) {
    return (0, request_1.request)({
        url: '/auth/login',
        method: 'POST',
        data: { username, password, expiresInMins: 60 }
    });
}
/** GET /auth/me. Needs the token, so it is sent with auth: true. */
function getMe() {
    return (0, request_1.request)({ url: '/auth/me', auth: true });
}
