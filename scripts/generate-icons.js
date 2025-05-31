const fs = require('fs');
const path = require('path');

// Punjabi-themed icon SVG template
const createIconSVG = size => `
<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="primaryGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#FF6B35;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#FF8A5C;stop-opacity:1" />
    </linearGradient>
    <linearGradient id="secondaryGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#2E8B57;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#4CAF50;stop-opacity:1" />
    </linearGradient>
    <linearGradient id="accentGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#FFD700;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#FFC107;stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <!-- Background circle -->
  <circle cx="${size / 2}" cy="${size / 2}" r="${
  size / 2 - 2
}" fill="url(#primaryGradient)" />
  
  <!-- Inner design elements -->
  <circle cx="${size / 2}" cy="${size / 2}" r="${
  size / 3
}" fill="url(#secondaryGradient)" opacity="0.8" />
  
  <!-- Punjabi-inspired geometric pattern -->
  <g transform="translate(${size / 2}, ${size / 2})">
    <!-- Central star/flower pattern -->
    <g fill="url(#accentGradient)">
      <polygon points="0,-${size / 6} ${size / 12},-${size / 12} ${
  size / 6
},0 ${size / 12},${size / 12} 0,${size / 6} -${size / 12},${size / 12} -${
  size / 6
},0 -${size / 12},-${size / 12}" />
    </g>
    
    <!-- Decorative circles -->
    <circle cx="0" cy="-${size / 4}" r="${
  size / 20
}" fill="white" opacity="0.9" />
    <circle cx="${size / 4}" cy="0" r="${
  size / 20
}" fill="white" opacity="0.9" />
    <circle cx="0" cy="${size / 4}" r="${
  size / 20
}" fill="white" opacity="0.9" />
    <circle cx="-${size / 4}" cy="0" r="${
  size / 20
}" fill="white" opacity="0.9" />
  </g>
  
  <!-- Letter 'P' for PunjabiPages -->
  <text x="${size / 2}" y="${
  size / 2 + size / 16
}" font-family="Arial, sans-serif" font-size="${
  size / 4
}" font-weight="bold" text-anchor="middle" fill="white">P</text>
</svg>
`;

// Icon sizes for different platforms
const iconSizes = {
  android: {
    'mipmap-mdpi': 48,
    'mipmap-hdpi': 72,
    'mipmap-xhdpi': 96,
    'mipmap-xxhdpi': 144,
    'mipmap-xxxhdpi': 192,
  },
  ios: {
    '20x20': 20,
    '20x20@2x': 40,
    '20x20@3x': 60,
    '29x29': 29,
    '29x29@2x': 58,
    '29x29@3x': 87,
    '40x40': 40,
    '40x40@2x': 80,
    '40x40@3x': 120,
    '60x60@2x': 120,
    '60x60@3x': 180,
    '1024x1024': 1024,
  },
};

// Generate iOS Contents.json
const generateIOSContentsJSON = () => ({
  images: [
    {
      idiom: 'iphone',
      scale: '2x',
      size: '20x20',
    },
    {
      idiom: 'iphone',
      scale: '3x',
      size: '20x20',
    },
    {
      idiom: 'iphone',
      scale: '2x',
      size: '29x29',
    },
    {
      idiom: 'iphone',
      scale: '3x',
      size: '29x29',
    },
    {
      idiom: 'iphone',
      scale: '2x',
      size: '40x40',
    },
    {
      idiom: 'iphone',
      scale: '3x',
      size: '40x40',
    },
    {
      idiom: 'iphone',
      scale: '2x',
      size: '60x60',
    },
    {
      idiom: 'iphone',
      scale: '3x',
      size: '60x60',
    },
    {
      idiom: 'ios-marketing',
      scale: '1x',
      size: '1024x1024',
    },
  ],
  info: {
    author: 'xcode',
    version: 1,
  },
});

// Function to create directories if they don't exist
const ensureDirectoryExists = dirPath => {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, {recursive: true});
  }
};

// Generate icons
const generateIcons = () => {
  console.log('🎨 Generating Punjabi-themed app icons...');

  // Generate Android icons
  console.log('📱 Generating Android icons...');
  Object.entries(iconSizes.android).forEach(([folder, size]) => {
    const androidPath = path.join(
      __dirname,
      '..',
      'android',
      'app',
      'src',
      'main',
      'res',
      folder,
    );
    ensureDirectoryExists(androidPath);

    const svgContent = createIconSVG(size);
    fs.writeFileSync(path.join(androidPath, 'ic_launcher.svg'), svgContent);
    fs.writeFileSync(
      path.join(androidPath, 'ic_launcher_round.svg'),
      svgContent,
    );

    console.log(`✅ Generated ${folder} icons (${size}x${size})`);
  });

  // Generate iOS icons
  console.log('🍎 Generating iOS icons...');
  const iosPath = path.join(
    __dirname,
    '..',
    'ios',
    'PunjabiPages',
    'Images.xcassets',
    'AppIcon.appiconset',
  );
  ensureDirectoryExists(iosPath);

  Object.entries(iconSizes.ios).forEach(([name, size]) => {
    const svgContent = createIconSVG(size);
    fs.writeFileSync(path.join(iosPath, `icon-${name}.svg`), svgContent);
    console.log(`✅ Generated iOS icon ${name} (${size}x${size})`);
  });

  // Generate Contents.json for iOS
  const contentsJSON = generateIOSContentsJSON();
  fs.writeFileSync(
    path.join(iosPath, 'Contents.json'),
    JSON.stringify(contentsJSON, null, 2),
  );

  console.log('🎉 Icon generation completed!');
  console.log(
    '📝 Note: SVG icons have been generated. You may need to convert them to PNG format for production use.',
  );
  console.log(
    '💡 Consider using tools like svg2png or online converters to create PNG versions.',
  );
};

// Run the script
if (require.main === module) {
  generateIcons();
}

module.exports = {generateIcons, createIconSVG};
