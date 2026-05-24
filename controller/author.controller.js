const Author = require("../schema/author.schema");

//  (Create)
exports.createAuthor = async (req, res) => {
    try {
        const newAuthor = new Author(req.body);
        await newAuthor.save();
        res.status(201).json({ message: "Muallif muvaffaqiyatli qo'shildi", data: newAuthor });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 2.(Read All)
exports.getAuthors = async (req, res) => {
    try {
        const authors = await Author.find();
        res.status(200).json(authors);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

//  (Read One)
exports.getAuthorById = async (req, res) => {
    try {
        const author = await Author.findById(req.params.id);
        if (!author) return res.status(404).json({ message: "Muallif topilmadi" });
        res.status(200).json(author);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

//  (Update)
exports.updateAuthor = async (req, res) => {
    try {
        const updatedAuthor = await Author.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedAuthor) return res.status(404).json({ message: "Muallif topilmadi" });
        res.status(200).json({ message: "Muallif ma'lumotlari yangilandi", data: updatedAuthor });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

//  (Delete)
exports.deleteAuthor = async (req, res) => {
    try {
        const deletedAuthor = await Author.findByIdAndDelete(req.params.id);
        if (!deletedAuthor) return res.status(404).json({ message: "Muallif topilmadi" });
        res.status(200).json({ message: "Muallif tizimdan o'chirildi" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};