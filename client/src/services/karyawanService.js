import api from "./api";

const createKaryawan = async (karyawanData) => {
    const response = await api.post('/karyawan', karyawanData);
    return response.data;
};

const getAllKaryawan = async () => {
    const response = await api.get('/karyawan');
    return response.data;
};

const getKaryawanById = async (id) => {
    const response = await api.get(`/karyawan/${id}`);
    return response.data;
};

const updateKaryawan = async (id, karyawanData) => {
    const response = await api.put(`/karyawan/${id}`, karyawanData);
    return response.data;
};

const deleteKaryawan = async (id) => {
    const response = await api.delete(`/karyawan/${id}`);
    return response.data;
};

const karyawanService = {
    createKaryawan,
    getAllKaryawan,
    getKaryawanById,
    updateKaryawan,
    deleteKaryawan
};

export default karyawanService;