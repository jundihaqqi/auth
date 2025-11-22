const { Karyawan } = require('../models');

exports.createKaryawan = async (req, res) => {
    try {
        const { nama, umur, gelar } = req.body;

        if (!nama || !umur || !gelar) {
            return res.status(400).json({ 
                message: 'Nama, umur, dan gelar harus diisi' 
            });
        }

        const karyawan = await Karyawan.create({ nama, umur, gelar });
        
        res.status(201).json({
            message: 'Karyawan berhasil ditambahkan',
            data: karyawan
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getAllKaryawan = async (req, res) => {
    try {
        const karyawan = await Karyawan.findAll({
            order: [['createdAt', 'DESC']]
        });
        
        res.status(200).json({
            message: 'Berhasil mengambil data karyawan',
            data: karyawan
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getKaryawanById = async (req, res) => {
    try {
        const { id } = req.params;
        
        const karyawan = await Karyawan.findByPk(id);
        
        if (!karyawan) {
            return res.status(404).json({ 
                message: 'Karyawan tidak ditemukan' 
            });
        }
        
        res.status(200).json({
            message: 'Berhasil mengambil data karyawan',
            data: karyawan
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateKaryawan = async (req, res) => {
    try {
        const { id } = req.params;
        const { nama, umur, gelar } = req.body;
        
        const karyawan = await Karyawan.findByPk(id);
        
        if (!karyawan) {
            return res.status(404).json({ 
                message: 'Karyawan tidak ditemukan' 
            });
        }
        
        await karyawan.update({ 
            nama: nama || karyawan.nama, 
            umur: umur !== undefined ? umur : karyawan.umur,
            gelar: gelar || karyawan.gelar
        });
        
        res.status(200).json({
            message: 'Karyawan berhasil diupdate',
            data: karyawan
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deleteKaryawan = async (req, res) => {
    try {
        const { id } = req.params;
        
        const karyawan = await Karyawan.findByPk(id);
        
        if (!karyawan) {
            return res.status(404).json({ 
                message: 'Karyawan tidak ditemukan' 
            });
        }
        
        await karyawan.destroy();
        
        res.status(200).json({
            message: 'Karyawan berhasil dihapus'
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};