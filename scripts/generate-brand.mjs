import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const mark = path.join(root, 'public', 'brand', 'kodar-mark.svg');
const icons = path.join(root, 'public', 'icons');
await fs.mkdir(icons, { recursive: true });

const png = async (size, file) => sharp(mark, { density: 384 }).resize(size, size).png().toFile(path.join(root, 'public', file));

await png(192, 'icons/icon-192.png');
await png(512, 'icons/icon-512.png');
await png(180, 'icons/apple-touch-icon.png');
await png(32, 'icons/favicon-32.png');

const shareSvg = await fs.readFile(path.join(root, 'public', 'images', 'share.svg'));
await sharp(shareSvg, { density: 144 }).resize(1200, 630).png().toFile(path.join(root, 'public', 'images', 'share.png'));
console.log('Brand icons and share card regenerated.');
