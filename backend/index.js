require('dotenv').config();
const express = require('express');
const { Sequelize, DataTypes } = require('sequelize');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const sequelize = new Sequelize(process.env.DB_NAME || 'stockdb',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || 'change_me', {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    dialect: 'mysql',
    logging: false
});

const Stock = sequelize.define('Stock', {
  symbol: { type: DataTypes.STRING, allowNull:false },
  price: { type: DataTypes.FLOAT, defaultValue:0 }
});

app.get('/api/health', (req,res)=>res.json({ok:true}));
app.get('/api/stocks', async (req,res)=>{
  const rows = await Stock.findAll();
  res.json(rows);
});
app.post('/api/stocks', async (req,res)=>{
  const s = await Stock.create(req.body);
  res.json(s);
});

const port = process.env.PORT || 3000;
sequelize.sync().then(()=>{
  app.listen(port, ()=>console.log('Server listening on',port));
}).catch(err=>{
  console.error('DB connection failed', err);
});
