/**
 * @param {string} phase
 * @return {import('next').NextConfig}
 */
function next_config(phase) {
  /**
   * @type {import('next').NextConfig}
   */
  const config = {
    output: 'export',
    reactStrictMode: true,
    poweredByHeader: false,
    compiler: { styledComponents: { ssr: true } },
  }
  return config
}
module.exports = next_config
