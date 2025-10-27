const { Router } = require('express');
const routes = Router();
//var crypto = require('crypto');

const cars = [
  {
    "id": 60,
    "manufacturer": "Nissan",
    "model": "LeBaron",
    "year": 1978,
    "vin": "NJ6FJVJI21F368416",
    "color": "teal",
    "price": 488.94
  },
  {
    "id": 39,
    "manufacturer": "Dodge",
    "model": "A8",
    "year": 2003,
    "vin": "FIJXOU0RCIOZ18873",
    "color": "green",
    "price": 899.14
  },
  {
    "id": 64,
    "manufacturer": "Honda",
    "model": "Fortwo",
    "year": 1986,
    "vin": "80LB6HH2DNZZ67501",
    "color": "mint green",
    "price": 42.46
  },
  {
    "id": 55,
    "manufacturer": "Nissan",
    "model": "CX-9",
    "year": 2025,
    "vin": "IHS1RUZD33RD30901",
    "color": "ivory",
    "price": 918.89
  },
  {
    "id": 56,
    "manufacturer": "Hyundai",
    "model": "Charger",
    "year": 1986,
    "vin": "LBCKA9IKA7U650028",
    "color": "purple",
    "price": 295.03
  },
  {
    "id": 44,
    "manufacturer": "Cadillac",
    "model": "2",
    "year": 2002,
    "vin": "BHOF0VNRQ7A683445",
    "color": "tan",
    "price": 303.28
  },
  {
    "id": 45,
    "manufacturer": "Volvo",
    "model": "911",
    "year": 2004,
    "vin": "MC5TSTAYKJU137835",
    "color": "red",
    "price": 986.89
  },
  {
    "id": 43,
    "manufacturer": "Jeep",
    "model": "1",
    "year": 2004,
    "vin": "DOP0U0HLT8FA80335",
    "color": "tan",
    "price": 899.45
  },
  {
    "id": 55,
    "manufacturer": "Dodge",
    "model": "Silverado",
    "year": 2010,
    "vin": "L288QARRWMRR18556",
    "color": "lime",
    "price": 891.23
  },
  {
    "id": 42,
    "manufacturer": "Polestar",
    "model": "Challenger",
    "year": 2004,
    "vin": "N7G6FBEB8MSK31105",
    "color": "violet",
    "price": 473.98
  }
]

routes.get('/cars', (req, res, error) => {
    try {
        return res.json(cars)
    }
    catch {
        return res.json(error)
    }
})
/*routes.post('/user/create', (req, res, error) => {
    try {
        return res.status(201).json({ message: 'Usuário criado' })
    }
    catch {
        return res.json(error)
    }
})*/

module.exports = routes