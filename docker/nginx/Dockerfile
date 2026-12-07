FROM nginx:1.31.10-alpine3.24@sha256:7fc0fb4af7bf006aeb31aea88069976060f8f0a0a86b667126742cc17f4e31ae

# Install the fixed Alpine packages before starting the read-only sidecar.
RUN apk add --no-cache \
        'busybox>=1.37.0-r32' \
        'busybox-binsh>=1.37.0-r32' \
        'libcrypto3>=3.5.10-r0' \
        'libssl3>=3.5.10-r0' \
        'libxml2>=2.13.9-r5' \
        'ssl_client>=1.37.0-r32'
