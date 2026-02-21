import UserModal from "../models/userModal.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export async function login(req, res) {

    const {email, password} = req.body;

    const user = await UserModal.findOne({email: email});

    if(!user || user.length === 0) {
        res.status(400).json({
            message: "No user like this"
        })
    } else {
        const hashedPasword = user.password;
        const result = bcrypt.compareSync(password, hashedPasword); // password match 
        let token = "";
        if(result) {
            const payload = {
                email: user.email,
                name: user.name,
                isOrganizer: user.isOrganizer
            }

            token = jwt.sign(
                payload,
                process.env.JWT_SECRET,
                {
                    expiresIn: "10m"
                }
            );

            res.status(200).json({
                message: result,
                token
            })
        }else{
            res.status(401).json({
                message: result,
            })
        }
    }
}

export async function signup(req, res) {

    const {name, password, email, isOrganizer} = req.body;

    if(!name || !password || !email) {
        res.status(400).json({
            message: "missing required fields"
        })
        return;
    }
    const userObject = UserModal({
        name,
        password: await encryptPassword(password) ,
        email,
        isOrganizer: isOrganizer || false
    })


    try {
        await userObject.save();
        res.status(200).json({
            message: "user created successfully",
        })
    } catch(error) {
        res.status(500).json({
            message: "something went wrong",
            error
        })
    }

}

// helper function to encrypt password
async function encryptPassword(plainTextPassword) {
    const saltRounds = await bcrypt.genSalt(10);
    const encryptedPassword = bcrypt.hashSync(plainTextPassword, saltRounds);
    return encryptedPassword
}