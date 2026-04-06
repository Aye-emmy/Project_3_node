const bcrypt = require('bcrypt');
const UserModel = require('../Models/user.model')
const jwt = require('jsonwebtoken');
const AccountModel = require('../Models/account.model');
const nodemailer = require('nodemailer')


let transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS
    }
});


const createUser = async (req, res) => {
    const { fullName, phoneNumber, email, password, role } = req.body

    const removeLeadingNumber = (input) => {
        const str = String(input);
        if (str.startsWith('0')) {
            return str.substring(1);
        }
        else if (str.startsWith('+234')) {
            return str.substring(4)
        }
        else {
            return str;
        }
    };
    formattedNumber = removeLeadingNumber(phoneNumber)
    accountNumber = Number(formattedNumber)

    try {
        const saltRound = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, saltRound)
        const user = await UserModel.create({
            fullName,
            phoneNumber,
            email,
            password: hashedPassword,
            accountNumber,
            role
        })

        const token = await jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '5h' })

        const userAccount = await AccountModel.create({
            _id: user.id,
            accountName: fullName,
            accountNumber,
            accountAmount: 1000,
        })

        res.status(201).send({
            message: "User created Successfully",
            data: {

                accountName: userAccount.accountName,
                accountNumber: userAccount.accountNumber,
                accountAmount: userAccount.accountAmount
            },
            token,
        })

        let mailOptions = {
            from: process.env.MAIL_USER,
            to: email,
            subject: 'Subject: Welcome to Nova Bank - Your account is ready!',
            html:`
            <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome to Nova Bank</title>
    <style>
        /* Reset and Base Styles */
        body {
            margin: 0;
            padding: 0;
            font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
            background-color: #f4f7f9;
            color: #1e293b;
            -webkit-font-smoothing: antialiased;
        }
        table {
            border-spacing: 0;
            border-collapse: collapse;
            width: 100%;
        }
        td {
            padding: 0;
        }
        img {
            border: 0;
            line-height: 100%;
            outline: none;
            text-decoration: none;
        }
        
        /* Main Layout */
        .email-container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            border-radius: 12px;
            overflow: hidden;
            margin-top: 20px;
            margin-bottom: 20px;
            box-shadow: 0 4px 10px rgba(0,0,0,0.05);
        }

        /* Header */
        .header {
            background-color: #0f172a;
            padding: 40px 20px;
            text-align: center;
        }
        .logo-circle {
            width: 50px;
            height: 50px;
            background: linear-gradient(135deg, #10b981 0%, #059669 100%);
            border-radius: 10px;
            display: inline-block;
            line-height: 50px;
            color: #ffffff;
            font-size: 24px;
            font-weight: bold;
            margin-bottom: 12px;
        }
        .brand-name {
            color: #ffffff;
            font-size: 20px;
            font-weight: 700;
            letter-spacing: 1px;
            text-transform: uppercase;
            margin: 0;
        }

        /* Hero Section */
        .hero {
            padding: 40px 40px 20px 40px;
            text-align: left;
        }
        .hero h1 {
            font-size: 28px;
            color: #0f172a;
            margin: 0 0 20px 0;
            font-weight: 800;
        }
        .hero p {
            font-size: 16px;
            line-height: 1.6;
            color: #475569;
            margin-bottom: 30px;
        }

        /* Steps Section */
        .features {
            padding: 0 40px 30px 40px;
        }
        .feature-item {
            padding: 15px 0;
            border-bottom: 1px solid #f1f5f9;
        }
        .feature-item:last-child {
            border-bottom: none;
        }
        .feature-icon {
            color: #10b981;
            font-size: 18px;
            font-weight: bold;
            margin-right: 10px;
        }
        .feature-text {
            font-size: 15px;
            color: #334155;
        }

        /* CTA Button */
        .cta-container {
            padding: 30px 40px 40px 40px;
            text-align: center;
        }
        .button {
            background-color: #10b981;
            color: #ffffff !important;
            padding: 16px 32px;
            text-decoration: none;
            border-radius: 6px;
            font-weight: 700;
            font-size: 16px;
            display: inline-block;
        }

        /* Footer */
        .footer {
            background-color: #f8fafc;
            padding: 30px 40px;
            text-align: center;
            font-size: 12px;
            color: #94a3b8;
            line-height: 1.8;
        }
        .footer a {
            color: #64748b;
            text-decoration: underline;
        }

        /* Responsive Mobile */
        @media screen and (max-width: 600px) {
            .email-container {
                margin-top: 0;
                border-radius: 0;
            }
            .hero {
                padding: 30px 20px;
            }
            .features {
                padding: 0 20px 20px 20px;
            }
        }
    </style>
</head>
<body>
    <table width="100%" cellpadding="0" cellspacing="0" role="presentation">
        <tr>
            <td align="center">
                <div class="email-container">
                    <!-- Header -->
                    <table width="100%" cellpadding="0" cellspacing="0" role="presentation">
                        <tr>
                            <td class="header">
                                <div class="logo-circle"></div>
                                <h2 class="brand-name">Nova Bank</h2>
                            </td>
                        </tr>
                    </table>

                    <!-- Main Content -->
                    <table width="100%" cellpadding="0" cellspacing="0" role="presentation">
                        <tr>
                            <td class="hero">
                                <h1>Welcome to the future of banking.</h1>
                                <p>Hi ${fullName},</p>
                                <p>We're thrilled to have you join Nova Bank. Your account is now officially active. You've just taken the first step toward a smarter, faster, and more secure financial experience.</p>
                            </td>
                        </tr>
                        <tr>
                            <td class="features">
                                <div class="feature-item">
                                    <span class="feature-icon">✓</span>
                                    <span class="feature-text"><strong>Instant Transfers:</strong> Send money globally in seconds.</span>
                                </div>
                                <div class="feature-item">
                                    <span class="feature-icon">✓</span>
                                    <span class="feature-text"><strong>Smart Analytics:</strong> Track every penny with auto-categorization.</span>
                                </div>
                                <div class="feature-item">
                                    <span class="feature-icon">✓</span>
                                    <span class="feature-text"><strong>Virtual Cards:</strong> Shop securely with disposable digital cards.</span>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td class="cta-container">
                                <a href="#" class="button">Get Started Now</a>
                            </td>
                        </tr>
                    </table>

                    <!-- Footer -->
                    <table width="100%" cellpadding="0" cellspacing="0" role="presentation">
                        <tr>
                            <td class="footer">
                                <p>This email was sent to you because you recently signed up for a Nova Bank account.</p>
                                <p>
                                    <a href="#">Help Center</a> &bull; 
                                    <a href="#">Privacy Policy</a> &bull; 
                                    <a href="#">Terms of Service</a>
                                </p>
                                <p>&copy; 2024 Nova Bank International. <br> 100 Financial Plaza, San Francisco, CA 94105</p>
                            </td>
                        </tr>
                    </table>
                </div>
            </td>
        </tr>
    </table>
</body>
</html>
            `
        };

        transporter.sendMail(mailOptions, function (error, info) {
            if (error) {
                console.log(error);
            } else {
                console.log('Email sent: ' + info.response);
            }
        });
    } catch (error) {
        console.log(error);
        res.status(400).send({
            message: "Account Creation Failed"
        })
    }
}

const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const isUser = await UserModel.findOne({ email });

        if (!isUser) {
            res.status(404).send({
                message: "Invalid Credentials"
            });
            return;
        };
        const isMatch = await bcrypt.compare(password, isUser.password);
        if (!isMatch) {
            res.status(404).send({
                message: "Invalid Credentials"
            });
            return;
        };

        const isUserId = isUser._id
        const isUserAccount = await AccountModel.findById(isUserId)
        const token = await jwt.sign({ id: isUser._id, role: isUser.role }, process.env.JWT_SECRET, { expiresIn: '5h' })
        res.status(200).send({
            message: "User Login Successful",
            data: {
                fullName: isUser.fullName,
                accountNumber: isUser.accountNumber,
                email: isUser.email,
                isUser,
                isUserAccount
            },
            token,
        });
    } catch (error) {
        console.log(error);

        res.status(400).send({
            message: "User Login Failed "
        });
    };
};

const deleteUser = async (req, res) => {
    const { id } = req.user;

    try {

        let account = await AccountModel.findById(id)
        const accountAmount = account.accountAmount


        if (accountAmount > 0) {
            res.status(403).send({
                message: "User's account balance must be zero before deleting the account"
            })
            return;
        }

        let user = await UserModel.findByIdAndDelete(id)
        let userAccount = await AccountModel.findByIdAndDelete(id)

        res.status(204).send({
            message: "User and User's account Deleted"
        })
    } catch (error) {
        console.log(error.message);

        res.status(401).send({
            message: "User and User's account cannot be deleted",

        })

    }
};

const deleteUserByAdmin = async (req, res) => {
    const { role } = req.user
    const { id } = req.params

    if (role !== "admin") {
        res.status(403).send({
            message: "Forbidden Request By User"
        })
        return;
    }

    try {

        let account = await AccountModel.findById(id)
        const accountAmount = account.accountAmount


        if (accountAmount > 0) {
            res.status(403).send({
                message: "User's account balance must be zero before deleting the account"
            })
            return;
        }

        let user = await UserModel.findByIdAndDelete(id)
        let userAccount = await AccountModel.findByIdAndDelete(id)


        res.status(204).send({
            message: "User and User's account Deleted"
        })
    } catch (error) {
        console.log(error.message);
        res.status(401).send({
            message: "User and User's account cannot be deleted",
        })
    }
}
const updateUser = async (req, res) => {
    const { id } = req.user
    const { fullName, phoneNumber } = req.body

    try {
        let user = await UserModel.findByIdAndUpdate(id, { fullName, phoneNumber })
        let userAccount = await AccountModel.findByIdAndUpdate(id, { accountName: fullName })

        res.status(202).send({
            message: "User Updated Successfully",
        })
    } catch (error) {
        console.log(error);
        res.status(404).send({
            message: "User cannot be updated"
        })
    }
};

const updateUserByAdmin = async (req, res) => {
    const isUserRole = req.user.role
    const { id } = req.params
    const { fullName, phoneNumber, email, role } = req.body

    if (isUserRole !== "admin") {
        res.status(403).send({
            message: "Forbidden Request By User"
        })
        return;
    }

    try {
        let user = await UserModel.findByIdAndUpdate(id, { fullName, phoneNumber, email, role })
        let userAccount = await AccountModel.findByIdAndUpdate(id, { accountName: fullName })

        res.status(202).send({
            message: "User Updated Successfully",
        })
    } catch (error) {
        console.log(error);
        res.status(404).send({
            message: "User cannot be updated"
        })
    }
}

const getAllUsers = async (req, res) => {
    const { role } = req.user

    try {
        let user = await UserModel.find().select('-password')
        let userAccount = await AccountModel.find()
        if (role !== "admin") {
            res.status(403).send({
                message: "Forbidden Request"
            })
            return
        }
        res.status(200).send({
            message: "All Users Fetched Successfully",
            data: user, userAccount
        })
    } catch (error) {
        console.log(error);
        res.status(404).send({
            message: "cannot get User at this time"
        })
    }
};


const getUser = async (req, res) => {
    const { id } = req.user
    const _id = id

    try {
        let user = await UserModel.findById({ _id }).select('-password')


        res.status(200).send({
            message: " User Fetched Successfully",
            data: user
        })
    } catch (error) {
        console.log(error);
        res.status(404).send({
            message: "Cannot get User at this time"
        })

    }


};

const verifyUser = async (req, res, next) => {
    try {
        const token = req.headers.authorization.split(" ")[1] ? req.headers.authorization.split(" ")[1] : req.headers.authorization.split(" ")[0]

        jwt.verify(token, process.env.JWT_SECRET, function (err, decoded) {
            if (err) {
                res.status(401).send({
                    message: "User Unauthorized"
                })
                return
            }

            req.user = decoded

            next()
        })
    } catch (error) {
        console.log(error);
        res.status(401).send({
            message: "User Verification Failed"
        })
    }
};

module.exports = {
    createUser,
    login,
    deleteUser,
    updateUser,
    getAllUsers,
    getUser,
    verifyUser,
    deleteUserByAdmin,
    updateUserByAdmin
}

