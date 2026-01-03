import fs from 'fs';

async function compareFiles(firstFilePath, secondFilePath) {
    const firstReadStream = fs.createReadStream(firstFilePath);
    const secondReadStream = fs.createReadStream(secondFilePath);

    const firstStreamIterator = firstReadStream[Symbol.asyncIterator]();
    const secondStreamIterator = secondReadStream[Symbol.asyncIterator]();

    while (true) {
        const [firstChunkResult, secondChunkResult] = await Promise.all([
            firstStreamIterator.next(),
            secondStreamIterator.next(),
        ]);

        if (firstChunkResult.done && secondChunkResult.done) {
            return true;
        }
        if (firstChunkResult.done || secondChunkResult.done) {
            return false;
        }

        const firstChunkBuffer = firstChunkResult.value;
        const secondChunkBuffer = secondChunkResult.value;

        if (firstChunkBuffer.length !== secondChunkBuffer.length) {
            return false;
        }

        for (let byteIndex = 0; byteIndex < firstChunkBuffer.length; byteIndex++) {
            if (firstChunkBuffer[byteIndex] !== secondChunkBuffer[byteIndex]) {
                return false;
            }
        }
    }
}




const startTime = process.hrtime.bigint();
compareFiles('a.bin', 'b.bin')
    .then(isEquals =>
        console.log(isEquals ? 'Files are the same!' : 'Files are different!')
    )
    .catch(error => console.error(error));
const endTime = process.hrtime.bigint();

console.log(endTime - startTime);