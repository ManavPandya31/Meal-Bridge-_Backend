const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "viswaspatel2501@gmail.com",
        pass: "qhxf fawq nwzd uigp",
    },
});

const sendMail = async (to, subject, htmlContent) => {
    const mailOptions = {
        from: `"MealBridge" <viswaspatel2501@gmail.com>`,
        to,
        subject,
        html: htmlContent,
    };

    try {
        const result = await transporter.sendMail(mailOptions);
        console.log("📧 Email sent successfully:", result.response);
        return { success: true, result };
    } catch (error) {
        console.error("❌ Failed to send email:", error.message);
        return { success: false, error: error.message };
    }
};

module.exports = sendMail;