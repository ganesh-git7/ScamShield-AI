
import re
import ipaddress
from urllib.parse import urlparse
import tldextract


SHORTENED_DOMAINS = {
    "bit.ly",
    "tinyurl.com",
    "t.co",
    "is.gd",
    "cutt.ly",
    "rb.gy",
    "shorturl.at"
}

TRUSTED_DOMAINS = {
    "google.com",
    "amazon.com",
    "microsoft.com",
    "paypal.com"
}


def analyze_url(url):

    findings = []

    url = url.strip()

    if not url:
        return {
            "status": "unknown",
            "indicators": [],
            "message": "Empty URL"
        }

    if not re.match(r"^https?://", url, re.I):
        url = "https://" + url

    try:
        parsed = urlparse(url)
        host = (parsed.hostname or "").lower().rstrip(".")

        if not host:
            raise ValueError("Invalid URL")

        info = tldextract.extract(host)

        registered_domain = (
            f"{info.domain}.{info.suffix}"
            if info.suffix else host
        )

        # 1. Shortened URL detection
        if registered_domain in SHORTENED_DOMAINS:
            findings.append({
                "code": "SHORTENED_URL",
                "description": "Shortened URL detected."
            })

        # 2. IP address detection
        try:
            ipaddress.ip_address(host)

            findings.append({
                "code": "IP_BASED_URL",
                "description": "URL uses an IP address."
            })

        except ValueError:
            pass

        # 3. Suspicious subdomain detection
        if len(info.subdomain.split(".")) >= 3:
            findings.append({
                "code": "SUSPICIOUS_SUBDOMAIN",
                "description": "Multiple subdomain levels detected."
            })

        # 4. URL structure detection
        if "@" in parsed.netloc:
            findings.append({
                "code": "SUSPICIOUS_URL_STRUCTURE",
                "description": "URL contains an @ character."
            })

        # 5. Possible lookalike domains
        for trusted in TRUSTED_DOMAINS:

            brand = trusted.split(".")[0]

            if registered_domain != trusted:
                if brand in info.domain:
                    findings.append({
                        "code": "LOOKALIKE_DOMAIN",
                        "description": (
                            f"Domain resembles {brand}."
                        )
                    })

        return {
            "status": "analyzed",
            "url": url,
            "domain": registered_domain,
            "indicators": findings,
            "message": (
                "Warning indicators detected."
                if findings else
                "No configured warnings detected. "
                "This URL is not verified as safe."
            )
        }

    except Exception:
        return {
            "status": "unknown",
            "indicators": [],
            "message": "Unable to analyze URL."
        }


# TESTING
if __name__ == "__main__":

    test_urls = [
        "https://bit.ly/example",
        "https://www.wikipedia.org",
        "https://192.168.1.1/login",
        "https://amazon-example.com/login"
    ]

    for url in test_urls:

        print("\nTesting:", url)

        result = analyze_url(url)

        print("Status:", result["status"])
        print("Domain:", result.get("domain"))
        print("Indicators:", result["indicators"])
        print("Message:", result["message"])

