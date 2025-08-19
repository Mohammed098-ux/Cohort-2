const express = require('express');
const { listPets, getPet, editPet, addPet, deletePet } = require('../controllers/petController');
const router = express.Router();

router.get('/',listPets);

router.get('/:id',getPet);

router.put('/:id',editPet);

router.post('/',addPet);

router.delete('/:id',deletePet);

module.exports = router;