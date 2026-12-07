import ImageKit from '@imagekit/nodejs';
import { config } from '../config/config.js';

const client = new ImageKit({
    privateKey: config.imagekitprivateid || process.env.imagekitprivateid,
});

export async function fileupload({ buffer, fileName, folder = "snitch" }) {
    const file = await ImageKit.toFile(buffer, fileName);
    const result = await client.files.upload({
        file,
        fileName,
        folder
    });
    return result;
}

export default fileupload;