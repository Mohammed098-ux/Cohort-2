function kidneyMiddleware(req,res,next){
     const kidneyId = req.query.kidneyId;
      
  if(kidneyId != 1 && kidneyId != 2){
    res.status(400).json({
      msg:"Something up with your input"
    })
  }
  next();
}

export default kidneyMiddleware;