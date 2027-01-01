import { CanvasTexture, SRGBColorSpace } from "three";

function canvasTexture(width, height, draw) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext("2d"), width, height);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

export const woodTexture = () =>
  canvasTexture(1024, 512, (context, width, height) => {
    context.fillStyle = "#a8794f";
    context.fillRect(0, 0, width, height);
    // A fixed seed keeps the grain identical between visits.
    let seed = 7;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let line = 0; line < 260; line += 1) {
      const y = random() * height;
      const wave = 2 + random() * 9;
      const phase = random() * 6;
      context.strokeStyle = `rgba(${random() > 0.5 ? "74,45,24" : "214,170,120"},${0.08 + random() * 0.22})`;
      context.lineWidth = 0.6 + random() * 2.4;
      context.beginPath();
      for (let x = 0; x <= width; x += 16)
        context.lineTo(x, y + Math.sin(x / 190 + phase) * wave);
      context.stroke();
    }
  });

export const thesisTexture = () =>
  canvasTexture(512, 360, (context, width, height) => {
    context.fillStyle = "#17233f";
    context.fillRect(0, 0, width, height);
    context.strokeStyle = "#c9a75a";
    context.lineWidth = 6;
    context.strokeRect(20, 20, width - 40, height - 40);
    context.fillStyle = "#dcbc6e";
    context.textAlign = "center";
    context.font = "600 78px Georgia, serif";
    context.fillText("SISP", width / 2, 128);
    context.font = "26px Georgia, serif";
    context.fillText("Academic Advisory Chat System", width / 2, 188);
    context.fillText("Regis Marie College", width / 2, 260);
    context.font = "22px Georgia, serif";
    context.fillText("BSCS Thesis · 2026", width / 2, 306);
  });
