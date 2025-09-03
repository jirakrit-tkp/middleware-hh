export const validateCreateAssignmentData = (req, res, next) => {
   if (!req.body.title || !req.body.content || !req.body.category || !req.body.email) {
    return res.status(401).json({
        message : "Missing data"
    })
   }

   if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(req.body.email)) {
    return res.status(401).json({
        message : "Invalid email"
    })
   }

   const subject = ["Math", "English", "Biology"]
   if (!subject.includes(req.body.category)) {
    return res.status(401).json({
        message : "Invalid category"
    })
   }

   if (!(req.body.content.length >= 500 && req.body.content.length <= 1000)) {
    return res.status(401).json({
        message : "Invalid content length (500-1000 characters)"
    })
   }
 
   next();
}