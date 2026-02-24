import jwt from 'jsonwebtoken'

const middleware = (req, res, next) => {
    const rowToken = req.headers.authorization.split(" ")
    const token = rowToken[1]
    jwt.verify(token, "jwt_secret", (err, decode) => {
        if (err) {
            res.json({
                success: false,
                code: 404,
                message: "Invalid Token",
                data: "",
                error: true
            })
        }
        else {
            req.user = decode;
            next()
        }
    })

}

export default middleware