import fs from 'fs';
import crypto from 'crypto';

function hashFile(path) {
    return new Promise(resolve => {
        const hash = crypto.createHash('sha256');
        fs.createReadStream(path)
            .on('data', d => hash.update(d))
            .on('end', () => resolve(hash.digest('hex')));
    });
}

const h1 = await hashFile('a.bin');
const h2 = await hashFile('b.bin');

const startTime = process.hrtime.bigint();
console.log(h1 === h2 ? 'Files are the same!' : 'Files are different!');
const endTime = process.hrtime.bigint();

console.log(endTime - startTime);