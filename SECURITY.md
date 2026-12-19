# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability in flowscope, please report it responsibly.

### How to Report

1. **Do not** open a public GitHub issue for security vulnerabilities.
2. Email the maintainer directly or use GitHub's private vulnerability reporting.
3. Include as much detail as possible: steps to reproduce, affected versions, potential impact.

### Response Timeline

- **Acknowledgment**: Within 48 hours
- **Initial Assessment**: Within 7 days
- **Fix and Release**: Within 30 days for critical issues

### Scope

flowscope is an offline tool with zero dependencies. Security concerns include:
- Input validation issues in data parsing
- Path traversal in file reading
- Denial of service from malformed input

### Supported Versions

| Version | Supported |
|---------|-----------|
| 1.0.x   | Yes       |

## Security Best Practices

- Always validate input data before analysis
- Do not process untrusted data without review
- Keep the tool updated to the latest version
