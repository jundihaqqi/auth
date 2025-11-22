const express = require('express');
const cors = require('cors');
const {sequelize} = require('./models');
const PORT = 3001;

const authRoute = require('./routes/authRoute');
const itemRoute = require('./routes/itemRoute');
const karyawanRoute = require('./routes/karyawanRoute');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true }));

app.use('/auth', authRoute);
app.use('/items', itemRoute);
app.use('/karyawan', karyawanRoute);

sequelize.authenticate()
.then(() =>{
    console.log('Databases terhubung...');
    app.listen(PORT, () => {
        console.log(`Server berjalan diPort ${PORT}`);
    });
})
.catch(err =>{
    console.log('Databases tidak terhubung:', err);
})