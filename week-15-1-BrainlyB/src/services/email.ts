import { checkApiUsageLimit } from "./apiUsageLimit";

type SendOtpEmailParams = {
    email: string;
    otp: string;
};

export async function sendOtpEmail({
    email,
    otp
}: SendOtpEmailParams) {

    await checkApiUsageLimit("brevo");

    const response = await fetch(
        "https://api.brevo.com/v3/smtp/email",
        {
            method: "POST",
            headers: {
                "api-key": process.env.BREVO_API_KEY!,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                sender: {
                    name: "Second Brainly",
                    email: process.env.BREVO_SENDER_EMAIL
                },
                to: [
                    {
                        email: email
                    }
                ],
                subject: "Password Reset OTP",
                htmlContent: `
                    <h2>Password Reset</h2>
                    <p>Your OTP is:</p>
                    <h1>${otp}</h1>
                    <p>This OTP expires in 5 minutes.</p>
                    <p>If you didn't request this, ignore this email.</p>
                `
            })
        }
    );

    if (!response.ok) {
        const errorData = await response.text();

        console.log("Brevo error:", response.status);
        console.log("Brevo response:", errorData)

        throw new Error("Failed to send OTP email");
    }

    return true;
}
