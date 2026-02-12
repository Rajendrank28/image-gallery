const ImageKit = require("@imagekit/nodejs");
require("dotenv").config();

const imagekit = new ImageKit({
  publicKey: "your_public_key",
  privateKey:process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: "https://ik.imagekit.io/your_id",
});

async function uploadFile(buffer) {
  const result = await imagekit.files.upload({
    file: buffer.toString("base64"),   // VERY IMPORTANT
    fileName: "image.jpg",
  });

  return result;
}

module.exports = uploadFile;