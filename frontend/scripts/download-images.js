const https = require('https');
const fs = require('fs');
const path = require('path');

const images = {
  categories: {
    apartment: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267',
    house: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994',
    villa: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811',
    land: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef',
    beachfront: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e',
    mountain: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b'
  },
  hero: {
    'hero-bg': 'https://images.unsplash.com/photo-1560518883-ce09059eeffa'
  }
};

const downloadImage = (url, filepath) => {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      if (response.statusCode === 200) {
        const writeStream = fs.createWriteStream(filepath);
        response.pipe(writeStream);
        writeStream.on('finish', () => {
          writeStream.close();
          resolve();
        });
      } else {
        reject(new Error(`Failed to download ${url}`));
      }
    }).on('error', reject);
  });
};

const downloadAllImages = async () => {
  const baseDir = path.join(__dirname, '..', 'public', 'images');

  // Download category images
  for (const [category, url] of Object.entries(images.categories)) {
    const filepath = path.join(baseDir, 'categories', `${category}.jpg`);
    console.log(`Downloading ${category} image...`);
    await downloadImage(url, filepath);
  }

  // Download hero image
  const heroUrl = images.hero['hero-bg'];
  const heroPath = path.join(baseDir, 'hero', 'hero-bg.jpg');
  console.log('Downloading hero image...');
  await downloadImage(heroUrl, heroPath);

  console.log('All images downloaded successfully!');
};

downloadAllImages().catch(console.error); 