import ipaddress
import re
from urllib.parse import urlsplit


URL_PATTERN = re.compile(r"(?:https?://|www\.)[^\s<>\"']+", re.IGNORECASE)
SHORTENERS = {"bit.ly", "tinyurl.com", "t.co", "is.gd", "cutt.ly", "rb.gy", "shorturl.at"}
BRANDS = ("paypal", "google", "microsoft", "apple", "amazon", "facebook", "instagram", "whatsapp", "sbi", "hdfc", "icici", "axisbank")
PAYMENT_TERMS = re.compile(r"\b(pay|payment|transfer|send money|processing fee|registration fee|refundable fee|deposit|upi|cashback|refund|prize|lottery|reward|otp|pin|password|blocked account|verify account)\b", re.IGNORECASE)
URGENT_PAYMENT = re.compile(r"\b(urgent|immediately|today|within\s+\d+\s+(?:minutes?|hours?)|will be blocked|disconnect(?:ed|ion)?|final notice)\b", re.IGNORECASE)
SENSITIVE_REQUEST = re.compile(r"\b(otp|one.time password|pin|password|cvv|card number|bank details|upi pin)\b", re.IGNORECASE)


def _indicator(code: str, severity: str, reason: str, evidence: str) -> dict:
    return {"code": code, "severity": severity, "reason": reason, "evidence": evidence[:180]}


def _urls(text: str) -> list[str]:
    return [match.rstrip(".,;:!?)]}") for match in URL_PATTERN.findall(text)]


def _host(url: str) -> str | None:
    candidate = url if "://" in url else f"http://{url}"
    try:
        host = (urlsplit(candidate).hostname or "").rstrip(".").lower()
        return host.encode("idna").decode("ascii") if host else None
    except (ValueError, UnicodeError):
        return None


def analyze_rules(text: str, type: str) -> list[dict]:
    indicators: list[dict] = []
    urls = _urls(text)

    if type == "url" and not urls:
        host = _host(text.strip())
        urls = [text.strip()] if host else []

    for url in urls:
        host = _host(url)
        evidence = url
        if not host:
            indicators.append(_indicator("INVALID_URL", "medium", "This link could not be parsed reliably. Check it carefully before opening.", evidence))
            continue

        try:
            ipaddress.ip_address(host)
            indicators.append(_indicator("IP_ADDRESS_HOST", "medium", "The link uses a raw IP address instead of a recognizable domain.", evidence))
        except ValueError:
            pass

        if host in SHORTENERS:
            indicators.append(_indicator("SHORTENED_URL", "medium", "A shortened link hides its final destination. Verify the destination independently before opening.", evidence))

        if urlsplit(url if "://" in url else f"http://{url}").path.lower().endswith(".apk"):
            indicators.append(_indicator("APK_DOWNLOAD", "critical", "This link downloads an Android app file. Do not install apps from links.", evidence))

        labels = host.translate(str.maketrans("0134", "olea")).split(".")
        if labels != host.split(".") and any(b in l for b in BRANDS for l in labels) and not any(b in host for b in BRANDS):
            indicators.append(_indicator("LOOKALIKE_DIGITS", "critical", "The domain uses digits to imitate a brand name.", evidence))
        labels = host.split(".")
        for brand in BRANDS:
            if any(brand in label and label != brand for label in labels):
                indicators.append(_indicator("POSSIBLE_BRAND_IMPERSONATION", "critical", f"The domain contains a lookalike form of {brand}; check the official domain carefully.", evidence))
                break

        if len(host) > 55 or host.count("-") >= 3:
            indicators.append(_indicator("UNUSUAL_DOMAIN", "medium", "The domain has characteristics commonly used to make links hard to recognize.", evidence))

        if re.search(r"@|%40", url, re.IGNORECASE):
            indicators.append(_indicator("MISLEADING_URL_FORMAT", "critical", "This link contains an @ sign that can make its displayed destination misleading.", evidence))

        if urlsplit(url if "://" in url else f"http://{url}").scheme.lower() == "http":
            indicators.append(_indicator("NO_HTTPS", "medium", "The link does not use HTTPS. Do not enter sensitive or payment information on it.", evidence))

    if type == "message":
        full_text = text
        text = re.sub(r"\b(?:never|do not|don't)\s+(?:share|disclose|tell)\b[^.!?,;]*", " ", text, flags=re.IGNORECASE)
        # An OTP merely being mentioned is not a request for it
        if not re.search(r"\b(send|share|tell|forward|reply)\b", text, re.IGNORECASE):
            text = re.sub(r"\b(?:\d{4,8} is your (?:otp|one.time password)|your (?:otp|one.time password)(?: for [\w ]+?)? is \d{4,8})\b", " ", text, flags=re.IGNORECASE)

        if re.search(r"\b(anydesk|teamviewer|quicksupport|rustdesk)\b", full_text, re.IGNORECASE):
            indicators.append(_indicator("REMOTE_ACCESS_APP", "critical", "Mentions a remote-access app. Scammers use these to control your phone. Do not install it for a caller or message.", full_text))
        if SENSITIVE_REQUEST.search(text):
            match = SENSITIVE_REQUEST.search(text)
            indicators.append(_indicator("SENSITIVE_INFO_REQUEST", "critical", "The message asks for an OTP, PIN, password, card detail, or banking information. Do not share these details.", match.group(0) if match else text))

        if re.search(r"\b(fee|deposit|pay|payment|transfer|upi)\b", text, re.IGNORECASE) and re.search(r"\b(job|prize|lottery|reward|refund|cashback|parcel|account|electricity|connection)\b", text, re.IGNORECASE):
            indicators.append(_indicator("PAYMENT_TRAP", "critical", "A payment is linked to a prize, refund, job, delivery, or account claim. Verify using the organization’s official channel before paying.", text))

        if PAYMENT_TERMS.search(text) and URGENT_PAYMENT.search(text):
            indicators.append(_indicator("URGENT_PAYMENT_PRESSURE", "medium", "The message combines payment or account language with urgency or a threat. Pause and verify independently.", text))

        if urls and not any(i["code"] == "PAYMENT_TRAP" for i in indicators) and (PAYMENT_TERMS.search(text) or SENSITIVE_REQUEST.search(text)):
            indicators.append(_indicator("LINK_WITH_FINANCIAL_REQUEST", "critical", "A link appears alongside payment or sensitive-account instructions. Do not use the link to sign in or pay.", urls[0]))

    return indicators
