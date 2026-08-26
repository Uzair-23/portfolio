/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: {
    appIsrStatus: false,
    buildActivityPosition: 'bottom-right', 
  },
  allowedDevOrigins: ['192.168.0.105'],
};

export default nextConfig;
