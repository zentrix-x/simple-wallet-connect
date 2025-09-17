# 🚀 WalletConnect Demo Guide

## What is WalletConnect?

WalletConnect is a protocol that enables secure communication between dApps (decentralized applications) and mobile wallets. It allows users to interact with blockchain applications without exposing their private keys.

## What is a WalletConnect URI?

A **WalletConnect URI** is a special link that contains connection information. It looks like:
```
wc:1234567890abcdef@2?relay-protocol=irn&symKey=abcdef1234567890
```

- **wc:** - Protocol identifier
- **1234567890abcdef** - Session ID
- **@2** - Protocol version
- **relay-protocol=irn** - Communication method
- **symKey=abcdef1234567890** - Encryption key

## How to Test the Demo

### Step 1: Download Bifrost Wallet
1. Visit [bifrostwallet.com](https://bifrostwallet.com)
2. Download and install Bifrost wallet on your mobile device
3. Create a new wallet or import an existing one

### Step 2: Initialize the Demo
1. Open the demo application in your browser
2. Click the **"Initialize Wallet"** button
3. Wait for the initialization to complete

### Step 3: Scan QR Code
1. A QR code will appear on the screen
2. Open Bifrost wallet on your mobile device
3. Look for "Scan QR Code" or "Connect dApp" option
4. Scan the QR code displayed on the demo

### Step 4: Approve Connection
1. Bifrost wallet will show a connection request
2. Review the dApp details
3. Click **"Approve"** to establish the connection

### Step 5: Test Features
Once connected, you can:
- View active sessions
- Test transaction signing (demo mode)
- Disconnect sessions
- Try manual URI connection

## QR Code vs URI

### QR Code
- **Visual representation** of the WalletConnect URI
- **Easy to scan** with mobile wallets
- **User-friendly** for mobile-to-desktop connections

### URI (Direct Link)
- **Text-based** connection string
- **Programmatic** - can be used in code
- **Copy-paste** friendly for manual connections

## Demo Features

✅ **QR Code Generation** - Automatic QR code creation
✅ **URI Copy/Paste** - Manual connection option
✅ **Session Management** - View and disconnect sessions
✅ **Real-time Status** - Connection status updates
✅ **Error Handling** - Clear error messages
✅ **Mobile Responsive** - Works on all devices

## Technical Details

- **Protocol**: WalletConnect v2
- **Network**: XRPL Mainnet
- **Wallet**: Bifrost Wallet
- **Framework**: Next.js 15
- **Styling**: Tailwind CSS with custom crypto theme

## Troubleshooting

### QR Code Not Working
- Ensure Bifrost wallet is updated
- Check camera permissions
- Try manual URI connection instead

### Connection Failed
- Verify internet connection
- Check if Bifrost wallet is running
- Try refreshing the page

### Demo URI Not Working
- This is a demo URI for testing purposes
- In production, use real WalletConnect URIs from actual dApps

## Next Steps

1. **Test with Real dApps**: Try connecting to actual XRPL dApps
2. **Customize Project ID**: Replace demo Project ID with your own
3. **Add Features**: Implement transaction signing, account info, etc.
4. **Deploy**: Host your dApp for public use

---

**Ready to test?** Open the demo and follow the steps above! 🎉
