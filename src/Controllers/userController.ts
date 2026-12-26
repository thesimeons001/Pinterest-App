import User from '..Model/usermodel.js'

export const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body

        const user = await User.findOne({ email })

        if (user) {
            return res.status(409).json({
                message: "User already exists"
            })
        }

    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error"
        })
    }
}