import { setError, setLoading, setUser } from '../features/auth/authslice.js';
import { register, login, getMe } from '../services/authapi.js';
import { useDispatch, useSelector } from 'react-redux';

export const useAuth = () => {
    const dispatch = useDispatch();
    const { user, loading, error } = useSelector((state) => state.auth || {});


    async function handleRegister({
        email,
        contact,
        password,
        fullname,
        isSeller = false,
    }) {
        try {
            dispatch(setLoading(true));
            dispatch(setError(null));

            const data = await register({
                email,
                contact,
                password,
                fullname,
                isSeller,
            });

            dispatch(setUser(data.user));
            dispatch(setLoading(false));

            return data;
        } catch (err) {
            const message = "Registration failed";
            dispatch(setError(message));
            dispatch(setLoading(false));
            throw err;
        }
    }

    async function handlelogin({ email, password }) {
        try {
            dispatch(setLoading(true));
            dispatch(setError(null));

            const data = await login({ email, password });

            dispatch(setUser(data.user));
            dispatch(setLoading(false));

            return data;
        } catch (err) {
            const message = "Login failed";
            dispatch(setError(message));
            dispatch(setLoading(false));
            throw err;
        }
    }

    async function handlegetme() {
        try {
            dispatch(setLoading(true));

            const data = await getMe();
            dispatch(setUser(data.user));
        } catch (err) {
            console.log(err);
        } finally {
            dispatch(setLoading(false));
        }
    }

    return { handleRegister, handlelogin, handlegetme, user, loading, error };


};