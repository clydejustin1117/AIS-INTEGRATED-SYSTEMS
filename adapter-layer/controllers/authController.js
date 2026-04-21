import * as AuthService from '../service/authService.js';
export const registerStudent = async (req, res) => {   
    const {firstName, lastName, dob, course, major, address, status} = req.body;
    try {
        const studentProfile = {
            firstName,
            lastName,
            dob,
            course,
            major,
            address,
            status
        }
        const result = await AuthService.registerStudent(studentProfile);
        res.status(201).json({
            sucess: true,
            message: result
        });
    } catch (error) {
        res.status(500).json({
            sucess: false,
            message: "An error occurred while registering the student."
        });
    }
}