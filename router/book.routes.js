const { Router } = require("express");
const router = Router();
const bookController = require("../controller/book.controller");

router.post("/books", bookController.createBook);      
router.get("/books", bookController.getBooks);         
router.get("/books/:id", bookController.getBookById);   
router.put("/books/:id", bookController.updateBook);   
router.delete("/books/:id", bookController.deleteBook); 

module.exports = router;