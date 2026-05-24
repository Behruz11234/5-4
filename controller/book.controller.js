const Book = require("../schema/book.schema");

//  Yangi kitob qo'shish (Create)
exports.createBook = async (req, res) => {
    try {
        const newBook = new Book(req.body);
        await newBook.save();
        res.status(201).json({ message: "Kitob muvaffaqiyatli qo'shildi", data: newBook });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Barcha kitoblarni olish yoki davrlar bo'yicha filterlash (Read All + Filter)
exports.getBooks = async (req, res) => {
    try {
        
        const filter = req.query.category ? { category: req.query.category } : {};
        
        const books = await Book.find(filter).populate("author");
        res.status(200).json(books);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

//Bitta kitobni ID bo'yicha olish (Read One)
exports.getBookById = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id).populate("author");
        if (!book) return res.status(404).json({ message: "Kitob topilmadi" });
        res.status(200).json(book);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

//Kitob ma'lumotlarini yangilash (Update)
exports.updateBook = async (req, res) => {
    try {
        const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedBook) return res.status(404).json({ message: "Kitob topilmadi" });
        res.status(200).json({ message: "Kitob muvaffaqiyatli yangilandi", data: updatedBook });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Kitobni o'chirish (Delete)
exports.deleteBook = async (req, res) => {
    try {
        const deletedBook = await Book.findByIdAndDelete(req.params.id);
        if (!deletedBook) return res.status(404).json({ message: "Kitob topilmadi" });
        res.status(200).json({ message: "Kitob tizimdan o'chirildi" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};