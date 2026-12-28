// A direct anchor keeps PDF access independent of optional measurement and JavaScript.
// AnalyticsEvents handles the existing consent-gated cv_download event.
export function CvDownloadButton({
  href = "/cv/youssef-youyou-cv.pdf",
  label = "Download Professional Profile (PDF)",
}: {
  href?: string;
  label?: string;
  preparing?: string;
  source?: string;
}) {
  return <a href={href} className="yy-button">{label}</a>;
}
