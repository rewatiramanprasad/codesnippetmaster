import db from "../config/db.js"

//create snippet
export const createSnippet = async (req, res) => {
    const { title, code, language, description } = req.body
    try {
        const snippet = await db.snippet.create({
            data: {
                title,
                code,
                language,
                description
            }
        })
        res.status(201).json(snippet)
    } catch (error) {
        res.status(500).json({ message: "Failed to create snippet", error: error.message })
    }
}

//get all snippets
export const getAllSnippets = async (req, res) => {
    try {
        const snippets = await db.snippet.findMany()
        res.status(200).json(snippets)
    } catch (error) {
        res.status(500).json({ message: "Failed to get snippets", error: error.message })
    }
}

//update snippet
export const updateSnippet = async (req, res) => {
    const { id } = req.params
    const { title, code, language, description } = req.body
    try {
        const snippet = await db.snippet.update({
            where: { id },
            data: {
                title,
                code,
                language,
                description
            }
        })
        res.status(200).json(snippet)
    } catch (error) {
        res.status(500).json({ message: "Failed to update snippet", error: error.message })
    }
}




//delete snippet
export const deleteSnippet = async (req, res) => {
    const { id } = req.params
    try {
        await db.snippet.delete({
            where: { id }
        })
        res.status(200).json({message:"Snippet deleted successfully"})
    } catch (error) {
        res.status(500).json({ message: "Failed to delete snippet", error: error.message })
    }
}
