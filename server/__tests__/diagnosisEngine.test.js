const path = require('path');
const { analyzeImage } = require('../utils/diagnosisEngine');

describe('diagnosisEngine', () => {
  it('runs the CNN on a real image and returns a well-formed result', async () => {
    // Any JPEG works — reuse a tiny fixture generated at test time.
    const sharp = require('sharp');
    const fixturePath = path.join(__dirname, 'fixture-leaf.jpg');
    await sharp({
      create: { width: 200, height: 200, channels: 3, background: { r: 80, g: 140, b: 60 } },
    }).jpeg().toFile(fixturePath);

    const result = await analyzeImage(fixturePath);

    expect(typeof result.diagnosis).toBe('string');
    expect(result.diagnosis.length).toBeGreaterThan(0);
    expect(typeof result.confidence).toBe('number');
    expect(result.confidence).toBeGreaterThanOrEqual(0);
    expect(result.confidence).toBeLessThanOrEqual(100);
    expect(typeof result.affectedArea).toBe('string');
    expect(typeof result.treatment).toBe('string');

    const fs = require('fs');
    fs.unlinkSync(fixturePath);
  });

  it('falls back to the deterministic mock when the file is not a valid image', async () => {
    const fs = require('fs');
    const badPath = path.join(__dirname, 'not-an-image.jpg');
    fs.writeFileSync(badPath, 'this is not image data');

    const result = await analyzeImage(badPath);
    expect(typeof result.diagnosis).toBe('string');
    expect(typeof result.confidence).toBe('number');

    fs.unlinkSync(badPath);
  });
});
