const CvDownloadButton = ({ className = "" }) => (
  <a
    href="/athar-cv.pdf"
    download="Athar_CV.pdf"
    className={`inline-flex items-center justify-center gap-3 px-8 py-4 text-sm tracking-[0.35rem] uppercase border border-white/30 text-white/90 hover:bg-white hover:text-black transition-all duration-300 ${className}`}
  >
    <span>Download CV</span>
    <span aria-hidden="true">↓</span>
  </a>
);

export default CvDownloadButton;
