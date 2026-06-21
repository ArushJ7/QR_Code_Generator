import iq from 'inquirer';
import qr from 'qr-image';
import fs from 'fs';

const answers = await iq.prompt([
  {
    type: 'input',
    name: 'url',
    message: 'Enter a URL:',
  },
]);

const qr_png = qr.image(answers.url, { type: 'png' });
qr_png.pipe(fs.createWriteStream('qr.png'));

console.log('QR code generated successfully!');