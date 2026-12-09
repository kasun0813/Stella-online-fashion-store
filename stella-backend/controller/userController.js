import User from '../models/user.js'
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"; 

export function createUser(req,res){

    const hashedPassword = bcrypt.hashSync(req.body.password,10)

    const user = new User({
        email : req.body.email,
        firstName : req.body.firstName,
        lastName : req.body.lastName,       
        password : hashedPassword,      
    })
        user.save().then(
            ()=>{
                res.json({
                    message: "User created successfully",
                })
            }
        ).catch(
            (err)=>{
                res.status(500).json({
                    message: "Error creating user",
                    error: err.message
                })
            }
        )       
}


export function LoginUser(req, res) {
    User.findOne({
        email: req.body.email
    })
    .then((user) => {
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const isPasswordMatching = bcrypt.compareSync(
            req.body.password,
            user.password
        );

        if (!isPasswordMatching) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                email: user.email,
                firstName: user.firstName,
                lastName: user.lastName,
                role: user.role,
                isEmailVerified: user.isEmailVerified
            },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        return res.json({
            message: "User logged in successfully",
            token: token,
            user: {
                email: user.email,
                firstName: user.firstName,
                lastName: user.lastName,
                role: user.role,
                isEmailVerified: user.isEmailVerified
            }
        });
    })
    .catch((err) => {
        console.error("Login error:", err);

        return res.status(500).json({
            message: "Error logging in user"
        });
    });
}
