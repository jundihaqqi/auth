import React, { useState, useEffect } from "react";
import { Container, Table, Button, Modal, Form, Alert } from "react-bootstrap";
import karyawanService from "../services/karyawanService";

const Karyawan = () => {
    const [karyawanList, setKaryawanList] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [currentKaryawan, setCurrentKaryawan] = useState(null);
    const [formData, setFormData] = useState({ nama: '', umur: '', gelar: '' });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        loadKaryawan();
    }, []);

    const loadKaryawan = async () => {
        try {
            const response = await karyawanService.getAllKaryawan();
            setKaryawanList(response.data);
        } catch (err) {
            setError('Gagal memuat data karyawan');
        }
    };

    const handleShowModal = (karyawan = null) => {
        if (karyawan) {
            setEditMode(true);
            setCurrentKaryawan(karyawan);
            setFormData({ 
                nama: karyawan.nama, 
                umur: karyawan.umur, 
                gelar: karyawan.gelar 
            });
        } else {
            setEditMode(false);
            setCurrentKaryawan(null);
            setFormData({ nama: '', umur: '', gelar: '' });
        }
        setShowModal(true);
        setError('');
        setSuccess('');
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setFormData({ nama: '', umur: '', gelar: '' });
        setEditMode(false);
        setCurrentKaryawan(null);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        
        try {
            if (editMode) {
                await karyawanService.updateKaryawan(currentKaryawan.id, formData);
                setSuccess('Karyawan berhasil diupdate');
            } else {
                await karyawanService.createKaryawan(formData);
                setSuccess('Karyawan berhasil ditambahkan');
            }
            loadKaryawan();
            handleCloseModal();
            setTimeout(() => setSuccess(''), 3000);
        } catch (err) {
            setError(err.response?.data?.message || 'Gagal menyimpan karyawan');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Apakah Anda yakin ingin menghapus karyawan ini?')) {
            try {
                await karyawanService.deleteKaryawan(id);
                setSuccess('Karyawan berhasil dihapus');
                loadKaryawan();
                setTimeout(() => setSuccess(''), 3000);
            } catch (err) {
                setError('Gagal menghapus karyawan');
            }
        }
    };

    return (
        <Container className="mt-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Data Karyawan</h2>
                <Button variant="primary" onClick={() => handleShowModal()}>
                    Tambah Karyawan
                </Button>
            </div>

            {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}
            {success && <Alert variant="success" dismissible onClose={() => setSuccess('')}>{success}</Alert>}

            <Table striped bordered hover responsive>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nama</th>
                        <th>Umur</th>
                        <th>Gelar</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    {karyawanList.length > 0 ? (
                        karyawanList.map((karyawan) => (
                            <tr key={karyawan.id}>
                                <td>{karyawan.id}</td>
                                <td>{karyawan.nama}</td>
                                <td>{karyawan.umur}</td>
                                <td>{karyawan.gelar}</td>
                                <td>
                                    <Button 
                                        variant="warning" 
                                        size="sm" 
                                        className="me-2"
                                        onClick={() => handleShowModal(karyawan)}
                                    >
                                        Edit
                                    </Button>
                                    <Button 
                                        variant="danger" 
                                        size="sm"
                                        onClick={() => handleDelete(karyawan.id)}
                                    >
                                        Hapus
                                    </Button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="5" className="text-center">Tidak ada data karyawan</td>
                        </tr>
                    )}
                </tbody>
            </Table>

            <Modal show={showModal} onHide={handleCloseModal}>
                <Modal.Header closeButton>
                    <Modal.Title>{editMode ? 'Edit Karyawan' : 'Tambah Karyawan'}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {error && <Alert variant="danger">{error}</Alert>}
                    <Form onSubmit={handleSubmit}>
                        <Form.Group className="mb-3">
                            <Form.Label>Nama</Form.Label>
                            <Form.Control
                                type="text"
                                name="nama"
                                value={formData.nama}
                                onChange={handleChange}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Umur</Form.Label>
                            <Form.Control
                                type="number"
                                name="umur"
                                value={formData.umur}
                                onChange={handleChange}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Gelar</Form.Label>
                            <Form.Control
                                type="text"
                                name="gelar"
                                value={formData.gelar}
                                onChange={handleChange}
                                required
                            />
                        </Form.Group>
                        <div className="d-flex justify-content-end">
                            <Button variant="secondary" className="me-2" onClick={handleCloseModal}>
                                Batal
                            </Button>
                            <Button variant="primary" type="submit">
                                {editMode ? 'Update' : 'Simpan'}
                            </Button>
                        </div>
                    </Form>
                </Modal.Body>
            </Modal>
        </Container>
    );
};

export default Karyawan;