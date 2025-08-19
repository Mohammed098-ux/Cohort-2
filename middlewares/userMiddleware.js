function userMiddleware(req,res,next){
    const username = req.headers.username;
    const password = req.headers.password;
     if(username != "shaizan" || password !="pass"){
    res.status(400).json({
      msg:"Something up with your input"
    })
    return;
  }
  next();
}

export default userMiddleware;