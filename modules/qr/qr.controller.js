import { generateUUID, getCurrentQRCode } from '../../utils/generateUUID.js';

// @desc    Get current QR code
// @route   GET /api/qr/current
// @access  Private
export const getCurrentQR = async (req, res) => {
  try {
    const qrData = getCurrentQRCode();
    
    res.json({
      success: true,
      message: 'QR code retrieved successfully',
      data: {
        qrCode: qrData.uuid,
        generatedAt: new Date(qrData.generatedAt).toISOString(),
        expiresAt: new Date(qrData.expiresAt).toISOString(),
        refreshInterval: parseInt(process.env.QR_REFRESH_INTERVAL) || 60000,
        user: {
          id: req.user._id,
          name: req.user.name,
          email: req.user.email
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to get QR code',
      error: error.message
    });
  }
};

// @desc    Force refresh QR code
// @route   POST /api/qr/refresh
// @access  Private
export const refreshQR = async (req, res) => {
  try {
    
    // This will force generate a new UUID
    const qrData = generateUUID();
    
    res.json({
      success: true,
      message: 'QR code refreshed successfully',
      data: {
        qrCode: qrData.uuid,
        generatedAt: new Date(qrData.generatedAt).toISOString(),
        expiresAt: new Date(qrData.expiresAt).toISOString()
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to refresh QR code',
      error: error.message
    });
  }
};
