import { v4 as uuidv4 } from 'uuid';

let currentQRCode = null;
let lastGeneratedTime = null;

export const generateUUID = () => {
  const now = Date.now();
  const refreshInterval = parseInt(process.env.QR_REFRESH_INTERVAL) || 60000;
  
  // Generate new UUID if no current code or 60 seconds have passed
  if (!currentQRCode || !lastGeneratedTime || (now - lastGeneratedTime) >= refreshInterval) {
    currentQRCode = uuidv4();
    lastGeneratedTime = now;
    console.log(`New QR Code generated: ${currentQRCode}`);
  }
  
  return {
    uuid: currentQRCode,
    generatedAt: lastGeneratedTime,
    expiresAt: lastGeneratedTime + refreshInterval
  };
};

export const getCurrentQRCode = () => {
  return generateUUID();
};
