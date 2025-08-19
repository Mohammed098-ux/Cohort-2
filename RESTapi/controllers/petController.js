

const getPet = (req, res) => {
    try{
        const resp = getItem(parseInt(req.params.id));
        res.status(200).json(resp);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const listPets = (req, res) => {
    try{
        const resp = listItems()
        res.status(200).json({
            resp
        })

    }catch(error){
        res.status(500).json({
            message: error.message
        })
    }
}


const editPets = (req,res)=>{
    try{
        const resp = editItem(parseInt(req.params.id))
        res.status(200).json({
            resp
        })
    }catch(error){
        res.status(500).json({
            message: error.message
        })
    }
}

const addPet = (req,res)=>{
    try{
        const resp = addItem(parseInt(req.params.id))
        res.status(200).json(resp)
    }catch(error){
        res.status(500).json({
            message: error.message
        })
    }
}

const deletePet = (req,res) =>{
    try{
        const resp = deleteItem(parseInt(req.params.id))
        res.status(200).json(resp)
    }catch(error){
        res.status(500).json({
            message: error.message
        })
    }
}

module.exports = {getPet,deletePet,addPet,editPets,listPets}