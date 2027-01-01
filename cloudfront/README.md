# CloudFront resources

## redirect-trailing-slash.js

Viewer-request CloudFront Function attached to the apex distribution. 301-redirects extension-less URIs to their trailing-slash form and
appends `index.html` to URIs that already end in `/`.

## custom-error-responses.json

`CustomErrorResponses` block for the apex distribution. Maps S3 `403` and `404`
to the branded page at `/404.html` and returns HTTP `404`, so removed or
mistyped URLs report a real not-found instead of serving the homepage with a
`200` (the Google Search Console "soft 404" case).

## Live settings

Applied with the AWS CLI on 1 January 2027. Not managed by Terraform.

- **Errors:** the block above.
- **Compression:** on, with the managed `CachingOptimized` cache policy (gzip
  and Brotli). `deploy.sh` sets `Cache-Control`.
- **Security headers:** the managed `SecurityHeadersPolicy`.

The `www` distribution only redirects to the apex domain, so
it needs none of these. To change a setting, run `get-distribution-config`,
edit the JSON, and run `update-distribution` with the returned `ETag`.
