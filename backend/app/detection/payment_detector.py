
import re

PAYMENT_RULES = {
    "JOB_UPFRONT_FEE": [
        r"(registration|processing) fee",
        r"pay.{0,40}job.{0,30}fee",
        r"job.{0,40}registration fee"
    ],

    "PRIZE_CLAIM_FEE": [
        r"pay.{0,40}(prize|reward).{0,30}fee",
        r"(prize|reward).{0,30}claiming fee"
    ],

    "FAKE_REFUND_FEE": [
        r"pay.{0,40}(to receive|to release).{0,20}refund",
        r"refund.{0,30}(processing fee|release fee)"
    ],

    "URGENT_TRANSFER": [
        r"(transfer|send).{0,30}money.{0,30}(immediately|urgent|now)",
        r"(urgent|immediate).{0,30}money transfer"
    ],

    "OTP_REQUEST": [
        r"(share|send|provide|reveal).{0,20}otp"
    ],

    "PIN_REQUEST": [
        r"(share|send|provide|reveal).{0,20}pin"
    ],

    "PASSWORD_REQUEST": [
        r"(share|send|provide|reveal).{0,20}password"
    ],

    "BANK_DETAILS_REQUEST": [
        r"(share|send|provide).{0,30}(bank|card) details"
    ]
}


def analyze_payment_message(message):

    text = message.lower()

    # Avoid flagging clear safety warnings
    protective_phrases = [
        "never share your otp",
        "do not share your otp",
        "don't share your otp",
        "never share your pin",
        "do not share your pin",
        "never share your password",
        "do not share your password"
    ]

    if any(phrase in text for phrase in protective_phrases):
        return {
            "status": "no_warning_detected",
            "indicators": []
        }

    findings = []

    for code, patterns in PAYMENT_RULES.items():

        for pattern in patterns:

            if re.search(pattern, text):

                findings.append({
                    "code": code,
                    "description": (
                        "Potential payment scam indicator: "
                        + code.replace("_", " ").lower()
                    )
                })

                break

    return {
        "status": (
            "warning" if findings
            else "no_warning_detected"
        ),
        "indicators": findings
    }


if __name__ == "__main__":

    test_messages = [
        "Pay registration fee to confirm your job",
        "Pay processing fee to claim your prize",
        "Pay a fee to receive your refund",
        "Transfer money immediately",
        "Send your OTP to receive your reward",
        "Share your bank details",
        "Your electricity bill is due tomorrow",
        "Your refund has been processed",
        "Never share your OTP with anyone"
    ]

    for message in test_messages:

        result = analyze_payment_message(message)

        print("\nMessage:", message)
        print("Result:", result)
