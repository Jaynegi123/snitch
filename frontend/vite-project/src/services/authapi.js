import axios from "axios";

const authapiInstance = axios.create({

    baseURL: "/api/auth",

    withCredentials: true

});

export async function register({ email, contact, password, fullname, isSeller }) {

    const response = await authapiInstance.post("/register", {

        email,

        contact,

        password,

        fullname,

        isSeller,

    });

    return response.data;
}

export async function login({ email, password }) {

    const response = await authapiInstance.post("/login", {

        email,

        password

    });

    return response.data;
}

export async function getMe() {

    const response = await authapiInstance.get("/me")
    return response.data
}