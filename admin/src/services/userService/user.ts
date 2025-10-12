import api from "../api";

export const getAllUsers = async () => {
    const res = await api.get(
        `${import.meta.env.VITE_PUBLIC_ENDPOINT}/admin/users`
    );
    return res.data;
};
export const deleteUser = async (id:string) => {
    const res = await api.delete(
        `${import.meta.env.VITE_PUBLIC_ENDPOINT}/admin/users/${id}`
    );
    return res.data;
}
