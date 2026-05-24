const { Router } = require("express");
const router = Router();
const authorController = require("../controller/author.controller");

router.post("/authors", authorController.createAuthor);       
router.get("/authors", authorController.getAuthors);        
router.get("/authors/:id", authorController.getAuthorById);   
router.put("/authors/:id", authorController.updateAuthor);   
router.delete("/authors/:id", authorController.deleteAuthor); 

module.exports = router;