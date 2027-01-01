import portrait360 from "../../assets/images/portrait-360.webp";
import portrait720 from "../../assets/images/portrait-720.webp";
import sisp640 from "../../assets/projects/sisp-640.webp";
import sisp1200 from "../../assets/projects/sisp-1200.webp";
import srs640 from "../../assets/projects/srs-640.webp";
import srs1200 from "../../assets/projects/srs-1200.webp";
import vertica640 from "../../assets/projects/vertica-640.webp";
import vertica1200 from "../../assets/projects/vertica-1200.webp";
import submission720 from "../../assets/thesis/submission-720.webp";
import submission1080 from "../../assets/thesis/submission-1080.webp";
import bound720 from "../../assets/thesis/bound-720.webp";
import bound1440 from "../../assets/thesis/bound-1440.webp";
import certificate320 from "../../assets/certificates/certificate-320.webp";
import certificateOriginal from "../../assets/certificates/Screenshot 2026-06-08 213045.png";

export const media = {
  portrait: {
    src: portrait720,
    srcSet: `${portrait360} 360w, ${portrait720} 720w`,
    width: 720,
    height: 720,
    fullSrc: portrait720,
    fullWidth: 720,
    fullHeight: 720,
  },
  sisp: {
    src: sisp640,
    srcSet: `${sisp640} 640w, ${sisp1200} 1200w`,
    width: 640,
    height: 360,
    fullSrc: sisp1200,
    fullWidth: 1200,
    fullHeight: 675,
  },
  srs: {
    src: srs640,
    srcSet: `${srs640} 640w, ${srs1200} 1200w`,
    width: 640,
    height: 360,
    fullSrc: srs1200,
    fullWidth: 1200,
    fullHeight: 675,
  },
  vertica: {
    src: vertica640,
    srcSet: `${vertica640} 640w, ${vertica1200} 1200w`,
    width: 640,
    height: 360,
    fullSrc: vertica1200,
    fullWidth: 1200,
    fullHeight: 675,
  },
  submission: {
    src: submission720,
    srcSet: `${submission720} 720w, ${submission1080} 1080w`,
    width: 720,
    height: 960,
    fullSrc: submission1080,
    fullWidth: 1080,
    fullHeight: 1440,
  },
  bound: {
    src: bound720,
    srcSet: `${bound720} 720w, ${bound1440} 1440w`,
    width: 720,
    height: 960,
    fullSrc: bound1440,
    fullWidth: 1440,
    fullHeight: 1920,
  },
  certificate: {
    src: certificate320,
    srcSet: `${certificate320} 320w`,
    width: 320,
    height: 454,
    fullSrc: certificateOriginal,
    fullWidth: 632,
    fullHeight: 897,
  },
};
