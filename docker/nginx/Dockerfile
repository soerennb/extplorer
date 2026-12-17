FROM nginx:1.31.11-alpine3.24@sha256:25a0ee122bb000ec1286aa01f6dd34c8e01fb1a2c730e723398c513093cdc2c8

# Install the fixed Alpine packages before starting the read-only sidecar.
RUN apk add --no-cache \
        'busybox>=1.37.0-r33' \
        'busybox-binsh>=1.37.0-r33' \
        'libcrypto3>=3.5.10-r0' \
        'libssl3>=3.5.10-r0' \
        'libxml2>=2.13.9-r5' \
        'ssl_client>=1.37.0-r33'
